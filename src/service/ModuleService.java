package service;

import java.util.List;

import xtwh.XtModule;

/**
 * 模块管理
 * 
 * @author fangshaolei 2013-8-27
 * 
 */
public interface ModuleService
{
	
	/**
	 * 获取模块树形结构JSON串
	 * 
	 * @param subSysId
	 * @param includeButton
	 *            是否包括按钮
	 * @return
	 */
	public String getModuleJSON(String subSysId, boolean includeButton);
	
	/**
	 * 获取模块树形结构JSON串
	 * 
	 * @param subSysId
	 * @param roleId
	 * @param includeButton
	 *            是否包括按钮
	 * @return
	 */
	public String getModuleJSON(String subSysId, String roleId, boolean includeButton);
	
	/**
	 * 获取角色的功能树根节点
	 * 
	 * @param subSysId
	 * @param roleId
	 * @param includeButton
	 *            是否包括按钮
	 * @return
	 */
	public List<XtModule> getRootModule(String subSysId, String roleId, boolean includeButton);
	
	/**
	 * 获取子系统功能树
	 * 
	 * @param subSysId
	 *            子系统ID
	 * @param includeButton
	 *            是否包括按钮
	 * @param includeDisabled
	 *            是否包含停用的
	 * @return
	 */
	public List<XtModule> getRootModules(String subSysId, boolean includeButton, boolean includeDisabled);
	
	/**
	 * 在List查找模块
	 * 
	 * @param modules
	 * @param moduleId
	 * @return
	 */
	public XtModule getModule(List<XtModule> modules, String moduleId);
	
	/**
	 * 在List查找根节点模块
	 * 
	 * @param modules
	 * @return
	 */
	public List<XtModule> getRootModules(List<XtModule> modules);
	
	/**
	 * 递归获取root的子节点
	 * 
	 * @param modules
	 * @param root
	 * @param includeButton
	 *            是否包括按钮
	 * @return
	 */
	public XtModule getChildren(List<XtModule> modules, XtModule root, boolean includeButton);
	
	/**
	 * 获取系统所有模块
	 * 
	 * @param subSysId
	 * @param includeButton
	 *            是否包括按钮
	 * @param includeDisabled
	 *            是否包含停用的
	 * @return
	 */
	public List<XtModule> list(String subSysId, boolean includeButton, boolean includeDisabled);
	
	/**
	 * 获取角色所有模块
	 * 
	 * @param subSysId
	 * @param roleId
	 * @param includeButton
	 *            是否包括按钮
	 * @return
	 */
	public List<XtModule> list(String subSysId, String roleId, boolean includeButton);
	
	/**
	 * 获取角色所有模块Id
	 * 
	 * @param subSysId
	 * @param roleId
	 * @return
	 */
	public String[] getModuleIds(String subSysId, String roleId);
	
	/**
	 * 保存模块
	 * 
	 * 
	 */
	public void save(XtModule module);
	
}
