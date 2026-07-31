package dao;

import java.sql.SQLException;
import java.util.List;
import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;
import xtwh.XtRole;

public class RoleDaoImp extends HibernateDaoSupport implements RoleDao
{
	
	@SuppressWarnings("unchecked")
	@Override
	public List<XtRole> list(String subSysId)
	{
		return getHibernateTemplate().find("FROM XtRole where subsys_id='" + subSysId + "'");
	}
	
	@Override
	public Boolean addRoleModules(final String subSysId, final String roleId, final String[] newModuleIds)
	{
		return getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			
			@Override
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				for (String moduleId : newModuleIds)
				{
					sb.append("SELECT '" + subSysId + "', '" + roleId + "', '" + moduleId + "' UNION ALL ");
				}
				int rows = session.createSQLQuery("INSERT INTO xt_role_module " + sb.substring(0, sb.length() - 10)).executeUpdate();
				if (rows > 0)
				{
					return true;
				}
				return false;
			}
		});
	}
	
	@Override
	public Boolean delete(final String subSysId, final String[] roleIds)
	{
		return getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			
			@Override
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				
				StringBuilder sb = new StringBuilder();
				for (String roleId : roleIds)
				{
					sb.append("'" + roleId + "', ");
				}
				int rows1 = session.createSQLQuery(
						"DELETE FROM xt_role WHERE subsys_id='" + subSysId + "' AND role_id IN (" + sb.substring(0, sb.length() - 2) + ")")
						.executeUpdate();
				int rows2 = session.createSQLQuery(
						"DELETE FROM xt_role_module WHERE subsys_id='" + subSysId + "' AND role_id IN (" + sb.substring(0, sb.length() - 2) + ")")
						.executeUpdate();
				int rows3 = session.createSQLQuery(
						"DELETE FROM xt_role_user WHERE subsys_id='" + subSysId + "' AND role_id IN (" + sb.substring(0, sb.length() - 2) + ")")
						.executeUpdate();
				if (rows1 > 0 && rows2 > 0 && rows3 > 0)
				{
					return true;
				}
				return false;
			}
		});
	}
	
	@Override
	public Boolean removeModules(final String subSysId, final String roleId, final String[] minusModules)
	{
		return getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			
			@Override
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				for (String moduelId : minusModules)
				{
					sb.append("'" + moduelId + "', ");
				}
				int rows = session.createSQLQuery(
						"DELETE FROM xt_role_module WHERE subsys_id='" + subSysId + "' and role_id='" + roleId + "' and module_id IN ("
								+ sb.substring(0, sb.length() - 2) + ")").executeUpdate();
				if (rows > 0)
				{
					return true;
				}
				return false;
			}
		});
	}
	
	@Override
	public Boolean save(XtRole role)
	{
		if (getHibernateTemplate().save(role) == null)
		{
			return false;
		}
		return true;
	}
	
	@Override
	public void update(XtRole role)
	{
		getHibernateTemplate().update(role);
	}
	@Override
	public String getRoleId(final String subSysId, final String userId)
	{
		return getHibernateTemplate().execute(new HibernateCallback<String>()
		{
			@SuppressWarnings("unchecked")
			@Override
			public String doInHibernate(Session session) throws HibernateException, SQLException
			{
				Query query = session.getNamedQuery("getRoleId");
				query.setString("subSysId", subSysId);
				query.setString("userId", userId);
				List<String> list = query.list();
				if (list.isEmpty())
				{
					return "";
				}
				return list.get(0).toString();
			}
		});
	}
}
