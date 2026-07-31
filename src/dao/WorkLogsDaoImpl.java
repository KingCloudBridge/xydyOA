package dao;

import java.sql.SQLException;
import java.util.List;
import java.util.Map;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import util.PageBean;

import dictinfo.WorkLogs;

public class WorkLogsDaoImpl extends HibernateDaoSupport implements WorkLogsDao
{

	private static final Log log = LogFactory.getLog(MarketDaoImp.class);
	public void add(WorkLogs u)
	{
		this.getHibernateTemplate().save(u);
	}
	
	public void update(WorkLogs u)
	{
		this.getHibernateTemplate().update(u);
	}
	
	public WorkLogs getWorkLog(int id)
	{
		return this.getHibernateTemplate().get(WorkLogs.class, id);
	}
	public void delLog(int id)
	{
		WorkLogs workLog = this.getHibernateTemplate().get(WorkLogs.class, id);
		this.getHibernateTemplate().delete(workLog);
	}
	@SuppressWarnings("unchecked")
	public PageBean getWorkLogFee(final int pageSize,final int pageNo, final Map<String,String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("SELECT b.name,fee_type,start_place,end_place,fee_amount,tools,a.create_time,a.log_content,order_no ");
				sb.append("FROM dbo.fy_market_detail f ");
				sb.append("LEFT JOIN dbo.work_logs a ON a.id=f.vouch_id ");
				sb.append("LEFT JOIN dbo.xt_employee b ON a.emp_code=b.code ");
				sb.append("LEFT JOIN dbo.c_agency c ON a.agency_code=c.agency_code ");
				sb.append("LEFT JOIN dbo.c_contacts d ON a.cont_code=d.cont_code ");
				StringBuilder sbt = new StringBuilder();
				sbt.append("SELECT COUNT(*) FROM dbo.fy_market_detail f ");
				sbt.append("LEFT JOIN dbo.work_logs a ON a.id=f.vouch_id ");
				sbt.append("LEFT JOIN dbo.xt_employee b ON a.emp_code=b.code ");
				if(null == map.get("empCode") || "".equals(map.get("empCode"))) // 员工下拉框没有值时，就是查询自己的日志
				{
					sb.append("WHERE a.emp_code = '"+map.get("mcode")+"' ");
					sbt.append("WHERE a.emp_code = '"+map.get("mcode")+"' ");
				}
				else
				{
					sb.append("LEFT JOIN dbo.c_authority e ON a.emp_code=e.emp_code ");
					sbt.append("LEFT JOIN dbo.c_authority e ON a.emp_code=e.emp_code ");
					
					sb.append("WHERE e.manager_code='"+map.get("mcode")+"' ");
					sbt.append("WHERE e.manager_code='"+map.get("mcode")+"' ");

					sb.append("AND a.emp_code='" + map.get("empCode") + "'");
					sbt.append("AND a.emp_code='" + map.get("empCode") + "'");
				}
				if(null!=map.get("type")&&!"".equals(map.get("type"))&&!map.get("type").equals("2"))
				{
					sb.append(" AND f.type='" + map.get("type")+"'");
					sbt.append(" AND f.type='" + map.get("type")+"'");
				}
				if(null!=map.get("feeType")&&!"".equals(map.get("feeType"))&&!map.get("feeType").equals("2"))
				{
					if(map.get("feeType").equals("0")){
						sb.append(" AND f.fee_type='0204'");
						sbt.append(" AND f.fee_type='0204'");
					}
					if(map.get("feeType").equals("1")){
						sb.append(" AND f.fee_type='0206'");
						sbt.append(" AND f.fee_type='0206'");
					}
				}
				if(null!=map.get("startDate")&&!"".equals(map.get("startDate")))
				{
					sb.append(" AND a.create_time>='" + map.get("startDate") + " 00:00:00'");
					sbt.append(" AND a.create_time>='" + map.get("startDate") + " 00:00:00'");
				}
				if(null!=map.get("endDate")&&!"".equals(map.get("endDate")))
				{
					sb.append(" AND a.create_time<='" + map.get("endDate") + " 23:59:59'");
					sbt.append(" AND a.create_time<='" + map.get("endDate") + " 23:59:59'");
				}
				sb.append(" ORDER BY create_time DESC");
				log.info("sb="+sb.toString());
				log.info("sbt="+sbt.toString());
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sbt.toString()).uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	@SuppressWarnings("unchecked")
	public PageBean getWorkLog(final int pageSize, final int pageNo, final Map<String,String> map)
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb
						.append("SELECT a.id,a.emp_code,b.name,a.agency_code,c.agency_name,a.cont_code,d.cont_name,d.cont_phone,a.log_title,a.log_content,a.create_time ");
				sb.append("FROM dbo.work_logs a ");
				sb.append("LEFT JOIN dbo.xt_employee b ON a.emp_code=b.code ");
				sb.append("LEFT JOIN dbo.c_agency c ON a.agency_code=c.agency_code ");
				sb.append("LEFT JOIN dbo.c_contacts d ON a.cont_code=d.cont_code ");
//				sb.append("LEFT JOIN dbo.c_authority e ON a.emp_code=e.emp_code ");
//				sb.append("WHERE e.manager_code='"+map.get("mcode")+"' ");
				StringBuilder sbt = new StringBuilder();
				sbt.append("SELECT COUNT(*) FROM dbo.work_logs a ");
				sbt.append("LEFT JOIN dbo.xt_employee b ON a.emp_code=b.code ");
//				sbt.append("LEFT JOIN dbo.c_authority e ON a.emp_code=e.emp_code ");
//				sbt.append("WHERE e.manager_code='"+map.get("mcode")+"' ");
				
				if(null == map.get("empCode") || "".equals(map.get("empCode"))) // 员工下拉框没有值时，就是查询自己的日志
				{
					sb.append("WHERE a.emp_code = '"+map.get("mcode")+"' ");
					sbt.append("WHERE a.emp_code = '"+map.get("mcode")+"' ");
				}
				else
				{
					sb.append("LEFT JOIN dbo.c_authority e ON a.emp_code=e.emp_code ");
					sbt.append("LEFT JOIN dbo.c_authority e ON a.emp_code=e.emp_code ");
					
					sb.append("WHERE e.manager_code='"+map.get("mcode")+"' ");
					sbt.append("WHERE e.manager_code='"+map.get("mcode")+"' ");

					sb.append("AND a.emp_code='" + map.get("empCode") + "'");
					sbt.append("AND a.emp_code='" + map.get("empCode") + "'");
				}
				
				if(null!=map.get("startDate")&&!"".equals(map.get("startDate")))
				{
					sb.append(" AND a.create_time>='" + map.get("startDate") + " 00:00:00'");
					sbt.append(" AND a.create_time>='" + map.get("startDate") + " 00:00:00'");
				}
				if(null!=map.get("endDate")&&!"".equals(map.get("endDate")))
				{
					sb.append(" AND a.create_time<='" + map.get("endDate") + " 23:59:59'");
					sbt.append(" AND a.create_time<='" + map.get("endDate") + " 23:59:59'");
				}
				sb.append("ORDER BY id DESC");
				List<Object[]> list = session.createSQLQuery(sb.toString()).setFirstResult(pageNo).setMaxResults(pageSize).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery(sbt.toString()).uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	public PageBean getJson()
	{
		return (PageBean) this.getHibernateTemplate().execute(new HibernateCallback()
		{
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<WorkLogs> list = session.createSQLQuery(
						"select id,name,alias,telephone,phone,e_mail,py_code,longitude,latitude,'' as attatch_ment from dict_employee").addEntity(
						WorkLogs.class).list();
				int totalProperty = (Long.valueOf(session.createSQLQuery("SELECT COUNT(*) FROM dict_employee").uniqueResult().toString())).intValue();
				return new PageBean(totalProperty, list);
			}
		});
	}
	
	@Override
	public WorkLogs downloadImg(int id)
	{
		return this.getHibernateTemplate().get(WorkLogs.class, id);
	}
}
