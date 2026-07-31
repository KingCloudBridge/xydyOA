package dao;

import java.sql.SQLException;

import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;
import financial.StatisMessage;

public class StatisMessageDaoImp extends HibernateDaoSupport implements StatisMessageDao
{
	
	@Override
	public void saveStatisMessage(StatisMessage sm)
	{
		this.getHibernateTemplate().save(sm);
	}
	
	@SuppressWarnings("unchecked")
	public int getSatisMessage(final String empCode)
	{
		Object count = getHibernateTemplate().execute(new HibernateCallback()
		{
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				sb.append("SELECT COUNT(*) FROM StatisMessage where emp_code='" + empCode + "' ");
				Long num = (Long) session.createQuery(sb.toString()).uniqueResult();
				return num;
			}
		});
		return Integer.parseInt(count.toString());
	}
}
