package dao;

import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.Date;

import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

public class CommonDaoImpl extends HibernateDaoSupport implements CommonDao
{
	/**
	 * 获取最大ID
	 * @param configName 数据库中配置表里的项目
	 * @return 返回对应表的最大ID
	 */
	public int getNewId(final String configName)
	{
		Integer max_id = this.getHibernateTemplate().execute(new HibernateCallback<Integer>()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
				Integer num = (Integer) session.createSQLQuery(
						"declare @max_id int " + " update xt_config set @max_id=config_value_int=config_value_int+1 " + " where  config_name='"
								+ configName + "' " + " select @max_id as " + configName).uniqueResult();
				return num;
			}
		});
		return max_id;
	}
	
	/**
	 * 获取日期类型最大ID
	 * @configName 数据库中配置表里的项目
	 * @datePartten 日期格式化字符串
	 * @indexLength 索引部分长度
	 * @return 返回对应表当天的最大ID (201501010001)
	 */
	public String getNewDateId(final String configName, final String datePartten, final int indexLength)
	{
		String newdateid=this.getHibernateTemplate().execute(new HibernateCallback<String>()
		{
			public String doInHibernate(Session session) throws HibernateException, SQLException
			{
				String today=new SimpleDateFormat(datePartten).format(new Date());
				
				String lastday = (String) session.createSQLQuery(
						"select config_value_text from dbo.xt_config where config_name = '" + configName + "'").uniqueResult();
				Integer lastindex = (Integer) session.createSQLQuery(
						"select config_value_int from dbo.xt_config where config_name = '" + configName + "'").uniqueResult();
				
				int newID=0;
				if(lastday.equals(today))
				{
					//日期不变，序号加1
					newID=lastindex+1;
					
					session.createSQLQuery(
							"update dbo.xt_config set config_value_int = "+ newID +" where config_name = '" + configName + "'").executeUpdate();
				}
				else
				{
					//日期变化，序号恢复
					newID=1;
					
					session.createSQLQuery(
							"update dbo.xt_config set config_value_text = '"+ today +"' where config_name = '" + configName + "'").executeUpdate();
					session.createSQLQuery(
							"update dbo.xt_config set config_value_int = "+ newID +" where config_name = '" + configName + "'").executeUpdate();
				}
				
				String str_newID = Integer.toString(newID);
				for(int i = str_newID.length(); i < indexLength; i++)
					str_newID = "0" + str_newID;
				
				return today + str_newID;
			}
		});
		
		return newdateid;
	}
	
	/**
	 * 获取子表对应主表的最大ID
	 * @param pkname 主键名称
	 * @param tablename 子表名称
	 * @param fkname 外键名称
	 * @param fkvalue 外键值
	 * @return 在对应主表主键的子表自增主键的最大ID
	 */
	public int getMaxSubId(final String pkname, final String tablename, final String fkname, final String fkvalue)
	{
		Integer max_id = this.getHibernateTemplate().execute(new HibernateCallback<Integer>()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
				Integer num = (Integer) session.createSQLQuery(	"select ISNULL(MAX("+pkname+"),0) from "+tablename+" where "+fkname+"= '" + fkvalue+"'").uniqueResult();
				return num;
			}
		});
		
		return ++max_id;
	}
}
