package dao;

import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.apache.log4j.Logger;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import util.PageBean;

public class XtLogDaoImp extends HibernateDaoSupport implements XtLogDao {

	static Logger log = Logger.getLogger(XtLogDaoImp.class);
	
	@SuppressWarnings("unchecked")
	public PageBean list(final String empCode, final String startTime, final String endTime, final int start, final int limit) {
		return getHibernateTemplate().execute(new HibernateCallback<PageBean>() {
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException {
				try {
					StringBuilder sb = new StringBuilder();
					sb.append(" FROM xt_log WHERE 1=1 ");
					if(empCode != null && !"".equals(empCode)){
						sb.append(" AND log_opid='"+empCode+"'");
					}
					if(startTime != null && !"".equals(startTime)){
						sb.append(" AND log_time>'"+startTime+"'");
					}
					if(endTime != null && !"".equals(endTime)){
						sb.append(" AND log_time<'"+endTime+"'");
					}
					
					int count = Long.valueOf(session.createSQLQuery("SELECT COUNT(*) " + sb.toString()).uniqueResult().toString()).intValue();
					List<Object[]> list = session.createSQLQuery("SELECT log_id, subsys_id, module_id, log_time, log_desc, log_opid, log_level "+ sb.toString()).setFirstResult(start).setMaxResults(limit).list();
					return new PageBean(count, list);
				} catch (Exception e) {
					e.printStackTrace();
					log.warn(String.format("获取业务操作日志时出错， empCode: %3$s, startTime: $4%s, endTime: $5%s", empCode, startTime, endTime));
				}
				return new PageBean(0, null);
			}
		});
		
		
	}

	public Boolean save(final Integer logId, final String subSysId, final String moduleId, final String desc, final String empCode, final String level) {
		return getHibernateTemplate().execute(new HibernateCallback<Boolean>() {
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException {
				try {
					String now = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date());
					int rows = session.createSQLQuery("INSERT INTO xt_log VALUES ("+logId+",'"+subSysId+"','"+moduleId+"','"+now+"','"+desc+"','"+empCode+"','"+level+"')").executeUpdate();
					if(rows > 0){
						return true;
					}
				} catch (Exception e) {
					e.printStackTrace();
					log.warn(String.format("记录业务操作日志时出错，logId: %1$d, subSysId: %2$s, moduleId: %3$s, desc: %4$s, empCode: %5$s, level: %6$s", logId, subSysId, moduleId, desc, empCode, level));
				}
				return false;
			}
		});
	}
	/*
	private SessionFactory	sessionFactory;
	
	public void setSessionFactory(SessionFactory sessionFactory)
	{
		this.sessionFactory = sessionFactory;
	}
	
	public Session getSession()
	{
		return sessionFactory.getCurrentSession();
	}
	
	@SuppressWarnings("unchecked")
	public PageBean list(final String empCode, final String startTime, final String endTime, final int start, final int limit)
	{
		try
		{
			StringBuilder sb = new StringBuilder();
			sb.append(" FROM xt_log WHERE 1=1 ");
			if (empCode != null && !"".equals(empCode))
			{
				sb.append(" AND log_opid='" + empCode + "'");
			}
			if (startTime != null && !"".equals(startTime))
			{
				sb.append(" AND log_time>'" + startTime + "'");
			}
			if (endTime != null && !"".equals(endTime))
			{
				sb.append(" AND log_time<'" + endTime + "'");
			}
			
			int count = Long.valueOf(getSession().createSQLQuery("SELECT COUNT(*) " + sb.toString()).uniqueResult().toString()).intValue();
			List<Object[]> list = getSession().createSQLQuery("SELECT log_id, subsys_id, module_id, log_time, log_desc, log_opid, log_level " + sb.toString())
					.setFirstResult(start).setMaxResults(limit).list();
			return new PageBean(count, list);
		} catch (Exception e)
		{
			e.printStackTrace();
			log.warn(String.format("获取业务操作日志时出错， empCode: %3$s, startTime: $4%s, endTime: $5%s", empCode, startTime, endTime));
		}
		return new PageBean(0, null);
	}
	
	public Boolean save(final Integer logId, final String subSysId, final String moduleId, final String desc, final String empCode, final String level)
	{
		try
		{
			String now = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date());
			int rows = getSession().createSQLQuery(
					"INSERT INTO xt_log VALUES (" + logId + ",'" + subSysId + "','" + moduleId + "','" + now + "','" + desc + "','" + empCode + "','" + level + "')")
					.executeUpdate();
			if (rows > 0)
			{
				return true;
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			log.warn(String.format("记录业务操作日志时出错，logId: %1$d, subSysId: %2$s, moduleId: %3$s, desc: %4$s, empCode: %5$s, level: %6$s", logId, subSysId, moduleId, desc, empCode,
					level));
		}
		return false;
	}*/
}
