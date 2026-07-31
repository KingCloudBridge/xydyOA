package dao;

import java.sql.SQLException;
import java.util.List;

import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import project.MessageRecord;

import util.PageBean;

public class MessageDaoImp extends HibernateDaoSupport implements MessageDao
{
	public void saveMessageRecord(MessageRecord m){
		getHibernateTemplate().save(m);
	}
	
	public void updateMessageRecord(MessageRecord m){
		getHibernateTemplate().update(m);
	}
	
	// 获得消息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getMessageRecordPage(final int pageSize, final int pageNo, final String empcode, final String fromdate, final String thrudate)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuffer sql = new StringBuffer();
				sql
						.append("SELECT MESSAGERECORD.message_id,MESSAGERECORD.message_type,MESSAGERECORD.message_content,MESSAGERECORD.send_emp,MESSAGERECORD.receive_emp,MESSAGERECORD.occur_time,MESSAGERECORD.send_time,MESSAGERECORD.status, EMP.name AS send_emp_ref FROM dbo.message_record MESSAGERECORD LEFT JOIN dbo.xt_employee EMP ON EMP.code = MESSAGERECORD.send_emp");
				String emp = "";
				if (!"00000".equals(empcode))
					emp = " WHERE MESSAGERECORD.send_emp = '" + empcode + "'";
				// String condition="";
				// if(prjcode!=null && !prjcode.equals(""))
				// condition+=" and pb.[prj_code] = '"+prjcode+"'";
				// if(fromdate!=null && !fromdate.equals(""))
				// condition+=" and pb.[bid_date] >= '"+fromdate.substring(0,
				// 10)+" 00:00:00'";
				// if(thrudate!=null && !thrudate.equals(""))
				// condition+=" and pb.[bid_date] <= '"+thrudate.substring(0,
				// 10)+" 23:59:59'";
				
				String orderby = " ORDER BY MESSAGERECORD.occur_time DESC";
				
				Query query = session.createSQLQuery(sql.toString() + emp + orderby);
				
				List list = query.setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(MESSAGERECORD.message_id) FROM dbo.message_record MESSAGERECORD" + emp).uniqueResult()
						.toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
}
