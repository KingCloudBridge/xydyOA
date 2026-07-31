package dao;

import java.sql.SQLException;
import java.util.List;
import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;
import util.PageBean;
import xtwh.XtRoleUser;
import xtwh.XtUser;

public class UserDaoImp extends HibernateDaoSupport implements UserDao
{
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getPage(final String subSysId, final int start, final int limit)
	{
		return getHibernateTemplate().execute(new HibernateCallback<PageBean>()
		{
			@Override
			public PageBean doInHibernate(Session session) throws HibernateException, SQLException
			{
				Query query1 = session.getNamedQuery("getUserCountInfo");
				query1.setString("subSysId", subSysId);
				Query query2 = session.getNamedQuery("getUserInfo");
				query2.setString("subSysId", subSysId);
				int totalPage = (Long.valueOf(query1.uniqueResult().toString())).intValue();
				List<Object[]> list = query2.setFirstResult(start).setMaxResults(limit).list();
				return new PageBean(totalPage, list);
			}
		});
	}
	
	@Override
	public XtUser get(final String subSysId, final String username)
	{
		return getHibernateTemplate().execute(new HibernateCallback<XtUser>()
		{
			@SuppressWarnings("unchecked")
			@Override
			public XtUser doInHibernate(Session session) throws HibernateException, SQLException
			{
				Query query = session.getNamedQuery("findUserByUserId");
				query.setString("subSysId", subSysId);
				query.setString("userName", username);
				List<XtUser> list = query.list();
				if (list.isEmpty())
				{
					return null;
				}
				return list.get(0);
			}
		});
	}
	
	/**
	 * 根据工号查找用户
	 * 
	 * @param subSysId
	 * @param empCode
	 * @return
	 */
	public XtUser getByEmpCode(final String subSysId, final String empCode)
	{
		return getHibernateTemplate().execute(new HibernateCallback<XtUser>()
		{
			@SuppressWarnings("unchecked")
			@Override
			public XtUser doInHibernate(Session session) throws HibernateException, SQLException
			{
				Query query = session.getNamedQuery("findUserByUserMi");
				query.setString("subSysId", subSysId);
				query.setString("userMi", empCode);
				List<XtUser> list = query.list();
				if (list.isEmpty())
				{
					return null;
				}
				return list.get(0);
			}
		});
	}
	
	@Override
	public Boolean save(final XtUser user)
	{
		if (null != getHibernateTemplate().save(user))
		{
			return true;
		}
		return false;
	}
	
	@Override
	public void update(XtUser user)
	{
		getHibernateTemplate().update(user);
	}
	
	@Override
	public List<Object[]> listByRoleId(final String subSysId, final String roleId)
	{
		return getHibernateTemplate().execute(new HibernateCallback<List<Object[]>>()
		{
			@SuppressWarnings("unchecked")
			@Override
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				Query query = session.getNamedQuery("getUserInfoByRoleId");
				query.setString("subSysId", subSysId);
				query.setString("roleId", roleId);
				return query.list();
			}
		});
	}
	
	public void addUserRole(XtRoleUser xru)
	{
		getHibernateTemplate().save(xru);
	}
	
	public void updateUserRole(XtRoleUser xru)
	{
		getHibernateTemplate().update(xru);
	}
	
	/**
	 * 获取用户系统权限
	 * 
	 * @param userId
	 * @return
	 */
	public List<Object[]> getSusSysByUser(final String userId)
	{
		return getHibernateTemplate().execute(new HibernateCallback<List<Object[]>>()
		{
			@SuppressWarnings("unchecked")
			@Override
			public List<Object[]> doInHibernate(Session session) throws HibernateException, SQLException
			{
				Query query = session.getNamedQuery("getSusSysByUser");
				query.setString("userId", userId);
				List<Object[]> list = query.list();
				return list;
			}
		});
	}
	
	@Override
	public boolean belongSubSys(final String subSysId, final String userId)
	{
		return getHibernateTemplate().execute(new HibernateCallback<Boolean>()
		{
			@Override
			public Boolean doInHibernate(Session session) throws HibernateException, SQLException
			{
				Query query = session.getNamedQuery("getCountUserInfoByUserId");
				query.setString("subSysId", subSysId);
				query.setString("userId", userId);
				int total = (Long.valueOf(query.uniqueResult().toString())).intValue();
				return (total > 0);
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public void deleteFromSubSys(final String subSysId, final String[] userIds)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
			@Override
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				for (String userId : userIds)
				{
					sb.append("'" + userId + "', ");
				}
				session.createSQLQuery(
						"DELETE FROM xt_user WHERE subsys_id='" + subSysId + "' AND user_id IN (" + sb.substring(0, sb.length() - 2) + ")")
						.executeUpdate();
				return null;
			}
		});
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public void deleteUserRole(final String subSysId, final String[] userIds)
	{
		getHibernateTemplate().execute(new HibernateCallback()
		{
			@Override
			public Object doInHibernate(Session session) throws HibernateException, SQLException
			{
				StringBuilder sb = new StringBuilder();
				for (String userId : userIds)
				{
					sb.append("'" + userId + "', ");
				}
				session.createSQLQuery(
						"DELETE FROM xt_role_user WHERE subsys_id='" + subSysId + "' AND user_id IN (" + sb.substring(0, sb.length() - 2) + ")")
						.executeUpdate();
				return null;
			}
		});
	}
	
	public Integer getAuthorizeEmp(final String subSysId, final String userId, final String password, final String moduleId)
	{
		return this.getHibernateTemplate().execute(new HibernateCallback<Integer>()
		{
			public Integer doInHibernate(Session session) throws HibernateException, SQLException
			{
				Query query = session.getNamedQuery("getUserAuthorized");
				query.setString("subSysId", subSysId);
				query.setString("userId", userId);
				query.setString("password", password);
				query.setString("moduleId", moduleId);
				int count = (Long.valueOf(query.uniqueResult().toString())).intValue();
				return count;
			}
		});
	}
	
}
