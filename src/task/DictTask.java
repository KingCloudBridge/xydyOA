package task;

import java.io.File;
import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.apache.commons.io.output.FileWriterWithEncoding;
import org.apache.log4j.Logger;
import org.dom4j.Document;
import org.dom4j.DocumentException;
import org.dom4j.Element;
import org.dom4j.io.SAXReader;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.springframework.dao.DataAccessException;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import util.JacksonUtil;
import util.JdbcUtil;

/**
 * 生成字典_计划任务
 * @author shiyiyong 2012,08,13
 *
 */
public class DictTask extends HibernateDaoSupport{

	public static Logger log = Logger.getLogger(DictTask.class);
	private static final String SAVEPATH = "dictData";
	
	/**
	 * 执行任务
	 */
	public void doTask(){
		cacheAllBean();
	}
	
	/**
	 * 
	 * @param id
	 */
	public boolean[] cacheAllBean(){
		beans = loadBeans();
		boolean[] flag = new boolean[beans.size()];
		for(int i=0; i<beans.size(); i++){
			if(cacheBean(beans.get(i))){
				flag[i] = true;
			}
		}
		return flag;
	}
	
	/**
	 * 生成字典缓存
	 * @param id	要缓存的Bean的ID
	 */
	public boolean cacheBean(String id){
		DictBean bean=loadBean(id);
		if(null==bean)
			return true;
		else
			return cacheBean(bean);
	}
	
	/**
	 * 生成字典缓存
	 * @param bean	要缓存的Bean
	 */
	@SuppressWarnings("unchecked")
	private boolean cacheBean(DictBean bean){
		try {
			Map<String, List> listBean = null;
			List beanList = null;
			if(bean.getRef().toUpperCase().contains("SELECT")){
				beanList = getListFromSQL(bean.getRef());
			}else{
				beanList = getList(bean.getRef());
			}
			if(beanList == null){
				return false;
			}
			listBean = new HashMap<String, List>();
			listBean.put("result", beanList);
			saveDict(bean.getFileName(), JacksonUtil.getJsonFromEntity(listBean, null));
			
			logger.info("生成字典文件：" + bean.getFileName());
		} catch (Exception e) {
			e.printStackTrace();
			return false;
		}
		
		return true;
	}
	
	/**
	 * 从数据库获取实体Bean集合
	 * @param beanName
	 * 			实体Bean的全限定类名
	 * @return
	 * 			实体Bean集合
	 */			
	@SuppressWarnings("unchecked")
	private List getList(final String beanName){
		List list = null;
		try {
			list = getHibernateTemplate().execute(new HibernateCallback<List>() {
				@Override
				public List doInHibernate(Session session) throws HibernateException, SQLException {
					return session.createQuery("FROM " + beanName).list();
				}
			});
		} catch (DataAccessException e) {
			e.printStackTrace();
			return null;
		}
		return list;
	}
	
	/**
	 * 从数据库获取Bean集合
	 * @param sql
	 * 			要执行的 SQL 语句
	 * @return
	 */
	@SuppressWarnings({ "deprecation", "unchecked" })
	private List getListFromSQL(final String sql){
		return getHibernateTemplate().execute(new HibernateCallback<List>() {
			@Override
			public List doInHibernate(Session session) throws HibernateException, SQLException {
				List<Map<String, String>> list = new ArrayList<Map<String,String>>();
				Connection conn = null;
				PreparedStatement ps = null;
				ResultSet rs = null;
				try {
					conn = session.connection();
					ps = conn.prepareStatement(sql);
					rs = ps.executeQuery();
					// 获取结果集列信息
					ResultSetMetaData metaData = rs.getMetaData();
					String[] columnLabels = new String[metaData.getColumnCount()];
					for(int i=0; i<columnLabels.length; i++){
						columnLabels[i] = metaData.getColumnLabel(i+1);
					}
					
					while(rs.next()){
						Map<String, String> row = new LinkedHashMap<String, String>();
						for(int i=0; i<columnLabels.length; i++){
							Object cell = rs.getObject(i+1);
							if(cell == null){
								row.put(columnLabels[i], "");
							}else{
								row.put(columnLabels[i], cell.toString().trim());
							}
						}
						list.add(row);
					}
				} catch (Exception e) {
					e.printStackTrace();
					return null;
				} finally {
					JdbcUtil.close(ps, conn, rs);
				}
				return list;
			}
		});
	}
	
	/**
	 * 获取要生成字典文件的集合
	 * @param confingFile 	配置文件名
	 * @param group 		要执行的任务分组，分组为空时则取整个任务的所有bean
	 * @return 				List<DictBean>
	 */
	@SuppressWarnings("unchecked")
	public List<DictBean> loadBeans(){
		Document document = null;
		List<DictBean> beans = new ArrayList<DictBean>();
		try {
			SAXReader saxReader = new SAXReader();
			document = saxReader.read(new File(DictTask.class.getResource("/"+configFile).getPath()));
		} catch (DocumentException e) {
			e.printStackTrace();
		}
		
		Element root = document.getRootElement();
		List<Element> nodes = null;
		if(group == null || group.equals("")){
			nodes = root.selectNodes("dictTasks//bean");
		}else{
			nodes = root.selectNodes("dictTasks/" + group + "/bean");
		}
		Iterator<Element> iterator = nodes.iterator();
		while(iterator.hasNext()){
			Element element = iterator.next();
			DictBean bean = new DictBean();
			bean.setId(element.attributeValue("id"));
			bean.setDesc(element.attributeValue("desc"));
			bean.setRef(element.attributeValue("ref"));
			bean.setFileName(element.attributeValue("fileName"));
			if(bean.getId() == null || bean.getRef() == null || bean.getFileName() == null){
				continue;
			}
			beans.add(bean);
		}
		
		return beans;
	}
	
	/**
	 * 获取要生成字典文件的
	 * @param configFile	配置文件名
	 * @param id			字典ID
	 * @return
	 */
	@SuppressWarnings("unchecked")
	private DictBean loadBean(String id){
		Document document = null;
		DictBean bean = null;
		try {
			SAXReader saxReader = new SAXReader();
			document = saxReader.read(new File(DictTask.class.getResource("/"+configFile).getPath()));
		} catch (DocumentException e) {
			e.printStackTrace();
		}
		
		Element root = document.getRootElement();
		List<Element> nodes = root.selectNodes("dictTasks//bean[@id='"+id+"']");
		if(!nodes.isEmpty()){
			Element element = nodes.get(0);
			bean = new DictBean();
			bean.setId(element.attributeValue("id"));
			bean.setDesc(element.attributeValue("desc"));
			bean.setRef(element.attributeValue("ref"));
			bean.setFileName(element.attributeValue("fileName"));
			if(bean.getRef() == null || bean.getFileName() == null){
				return null;
			}
		}

		
		return bean;
	}
	
	/**
	 * 保存字典文件
	 * @param fileName
	 * 			字典文件名
	 * @param json
	 * 			字典内容（JSON 字符串）
	 * @return
	 * 			是否保存成功
	 */
	private boolean saveDict(String fileName, String json){
		String path = DictTask.class.getResource("/").getPath();
		path = path.substring(0, path.length()-16)+SAVEPATH+"/";
		File file = new File(path+"/" + fileName); 
		try {
			FileWriterWithEncoding fw = new  FileWriterWithEncoding(file, "UTF-8");
			fw.write(json);
			fw.flush();
			fw.close();
		} catch (IOException e) {
			e.printStackTrace();
			return false;
		}
		
		return true;
	}
	
	private String configFile;  	// 配置文件名
	private String group;			// 执行的任务分组
	private List<DictBean> beans;	// 解析得到的缓存的字典
	
	public String getConfigFile() {
		return configFile;
	}
	public void setConfigFile(String configFile) {
		this.configFile = configFile;
	}
	public String getGroup() {
		return group;
	}
	public void setGroup(String group) {
		this.group = group;
	}
	
	public static void main(String[] args) {
		/*@SuppressWarnings("unused")
		FileSystemXmlApplicationContext txt = new FileSystemXmlApplicationContext("WebRoot/WEB-INF/applicationContext_Task.xml");
		while(true){
			
		}*/
		/*DictTask dt = new DictTask();
		dt.loadBeans();*/
	}
	
	
}
