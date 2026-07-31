package dao;

import java.sql.SQLException;
import java.util.List;

import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.Session;
import org.springframework.orm.hibernate3.HibernateCallback;
import org.springframework.orm.hibernate3.support.HibernateDaoSupport;

import xtwh.XtModule;

public class ModuleDaoImp extends HibernateDaoSupport implements ModuleDao
{
	
	@Override
	public List<XtModule> list(final String subSysId, final boolean includeButton, final boolean includeDisabled)
	{
		return getHibernateTemplate().execute(new HibernateCallback<List<XtModule>>()
		{
			@SuppressWarnings("unchecked")
			@Override
			public List<XtModule> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String hql = "FROM XtModule WHERE subsys_id=?";
				if (!includeButton)
				{
					hql += " and module_flag<2";
				}
				if (!includeDisabled)
				{
					hql += " and run_flag='1'";
				}
				return session.createQuery(hql).setString(0, subSysId).list();
			}
		});
	}
	
	@Override
	public List<XtModule> list(final String subSysId, final String roleId, final boolean includeButton)
	{
		return getHibernateTemplate().execute(new HibernateCallback<List<XtModule>>()
		{
			@SuppressWarnings("unchecked")
			@Override
			public List<XtModule> doInHibernate(Session session) throws HibernateException, SQLException
			{
				String hql = "SELECT m FROM XtModule m,XtRoleModule rm  WHERE m.subsys_id=rm.subsys_id and m.module_id=rm.module_id and rm.subsys_id=? and rm.role_id=?";
				if (!includeButton)
				{
					hql += " and m.module_flag<2";
				}
				return session.createQuery(hql).setString(0, subSysId).setString(1, roleId).list();
			}
		});
	}
	
	@Override
	public String[] getModuleIds(final String subSysId, final String roleId)
	{
		return getHibernateTemplate().execute(new HibernateCallback<String[]>()
		{
			@SuppressWarnings("unchecked")
			@Override
			public String[] doInHibernate(Session session) throws HibernateException, SQLException
			{
				Query query = session.getNamedQuery("getModuleId");
				query.setString("subSysId", subSysId);
				query.setString("roleId", roleId);
				List<String> list = query.list();
				if (list.isEmpty() || list.get(0).equals(""))
				{
					return new String[] {};
				}
				return list.toArray(new String[] {});
			}
		});
	}
	
	/**
	 * 保存模块
	 * 
	 * @author fangshaolei 2013/03/28
	 */
	public void save(XtModule module)
	{
		getHibernateTemplate().saveOrUpdate(module);
	}
	
}
