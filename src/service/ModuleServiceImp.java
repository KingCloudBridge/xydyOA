package service;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

import util.JacksonUtil;
import xtwh.XtModule;
import dao.ModuleDao;

public class ModuleServiceImp implements ModuleService
{
	
	private ModuleDao moduleDao;
	
	public void setModuleDao(ModuleDao moduleDao)
	{
		this.moduleDao = moduleDao;
	}
	//11111
	@Override
	public List<XtModule> getRootModules(String subSysId, boolean includeButton, boolean includeDisabled)
	{
		//获取所有的模块
		List<XtModule> modules = list(subSysId, includeButton, includeDisabled);
		//主模块
		List<XtModule> roots = getRootModules(modules);
		
		Iterator<XtModule> iterator = roots.iterator();
		XtModule module = null;
		while (iterator.hasNext())
		{
			module = iterator.next();
			module = getChildren(modules, module, includeButton);
		}
		
		return roots;
	}
	//查询出所有的模块
	@Override
	public List<XtModule> list(String subSysId, boolean includeButton, boolean includeDisabled)
	{
		try
		{
			return moduleDao.list(subSysId, includeButton, includeDisabled);
		} catch (Exception e)
		{
			e.printStackTrace();
			return null;
		}
	}
	//获得主模块
	public List<XtModule> getRootModules(List<XtModule> modules)
	{
		Iterator<XtModule> iterator = modules.iterator();
		List<XtModule> list = new ArrayList<XtModule>();
		XtModule module = null;
		String parentId = null;
		while (iterator.hasNext())
		{
			module = iterator.next();
			parentId = module.getParent_id();
			if (parentId == null || parentId.equals(""))
			{
				list.add(module);
			}
		}
		return list;
	}
	//根据主模块添加子模块
	public XtModule getChildren(List<XtModule> modules, XtModule root, boolean includeButton)
	{
		Iterator<XtModule> iterator = modules.iterator();
		XtModule module = null;
		String parentId = null;
		while (iterator.hasNext())
		{
			module = iterator.next();
			parentId = module.getParent_id();
			if (parentId == null || parentId.equals(root.getModule_id()))
			{
				if (module.getLeaf())
				{
					if (includeButton)
					{ // 如果包含按钮级别
						boolean hasChild = false;
						for (XtModule m : modules)
						{ // 检查该节点是否有子节点
							if (m.getParent_id().equals(module.getModule_id()))
							{
								hasChild = true;
								break;
							}
						}
						if (hasChild)
						{ // 有子节点则添加其子节点
							module.setLeaf(false);
							root.getChildren().add(getChildren(modules, module, includeButton));
						} else
						{
							root.getChildren().add(module);
						}
						
					} else
					{
						root.getChildren().add(module);
					}
				} else
				{
					root.getChildren().add(getChildren(modules, module, includeButton));
				}
			}
		}
		return root;
	}
	@Override
	public List<XtModule> list(String subSysId, String roleId, boolean includeButton)
	{
		try
		{
			return moduleDao.list(subSysId, roleId, includeButton);
		} catch (Exception e)
		{
			e.printStackTrace();
			return null;
		}
	}
	
	public String getModuleJSON(String subSysId, boolean includeButton)
	{
		List<XtModule> modules = list(subSysId, includeButton, true);
		return getModuleJSON(modules, includeButton);
	}
	
	public String getModuleJSON(String subSysId, String roleId, boolean includeButton)
	{
		List<XtModule> modules = list(subSysId, roleId, includeButton);
		return getModuleJSON(modules, includeButton);
	}
	
	private String getModuleJSON(List<XtModule> modules, boolean includeButton)
	{
		List<XtModule> roots = getRootModules(modules);
		Iterator<XtModule> iterator = roots.iterator();
		XtModule module = null;
		while (iterator.hasNext())
		{
			module = iterator.next();
			module = getChildren(modules, module, includeButton);
		}
		
		XtModule root = new XtModule();
		root.setModule_desc(".");
		root.setChildren(roots);
		return JacksonUtil.getJsonFromEntity(root, null);
	}
	
	public XtModule getModule(List<XtModule> modules, String moduleId)
	{
		Iterator<XtModule> iterator = modules.iterator();
		XtModule module = null;
		while (iterator.hasNext())
		{
			module = iterator.next();
			if (module.getModule_id().equals(moduleId))
			{
				return module;
			}
		}
		return null;
	}


	@Override
	public String[] getModuleIds(String subSysId, String roleId)
	{
		return moduleDao.getModuleIds(subSysId, roleId);
	}
	
	@Override
	public List<XtModule> getRootModule(String subSysId, String roleId, boolean includeButton)
	{
		
		List<XtModule> modules = list(subSysId, roleId, includeButton);
		List<XtModule> roots = getRootModules(modules);
		Iterator<XtModule> iterator = roots.iterator();
		XtModule module = null;
		while (iterator.hasNext())
		{
			module = iterator.next();
			module = getChildren(modules, module, includeButton);
		}
		
		return roots;
	}
	
	/**
	 * 保存模块
	 * 
	 * @author fangshaolei 2013/03/28
	 */
	public void save(XtModule module)
	{
		moduleDao.save(module);
	}
}
