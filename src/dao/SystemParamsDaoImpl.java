package dao;

import java.sql.SQLException;
import java.util.List;
import org.hibernate.Hibernate;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

public class SystemParamsDaoImpl extends HibernateDaoSupport implements SystemParamsDao
{
	
	@SuppressWarnings("unchecked")
	public List<Object[]> getSystemParams(final String subsys_id)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<List<Object[]>>()
		{
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				List<Object[]> list = session.createSQLQuery("select * from xt_system_params as a where a.subsys_id='" + subsys_id + "'").list();
				return list;
			}
		});
	}
	
	public boolean updateParamsRunFlag(final String code, final String runFlag)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "update xt_system_params set run_flag='" + runFlag + "' where code='" + code + "'";
				int row = session.createSQLQuery(sql).executeUpdate();
				if (row > 0)
				{
					return true;
				} else
				{
					return false;
				}
			}
		});
		
	}
	
	public String getParamsRunFlag(final String code)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<String>()
		{
			public String doInHibernate(Session session) throws HibernateException, SQLException
			{
				String sql = "select run_flag from xt_system_params where code='" + code + "'";
				String run_flag = session.createSQLQuery(sql).addScalar("run_flag", Hibernate.STRING).uniqueResult().toString();
				return run_flag;
			}
		});
		
	}
}
