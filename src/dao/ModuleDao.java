package dao;

import java.util.List;

import xtwh.XtModule;

/**
 * 模块管理
 * 
 * @author fangshaolei 2013-8-27
 * 
 */
public interface ModuleDao
{
	
	/**
	 * 获取系统的所有模块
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
	 * 获取角色的所有模块
	 * 
	 * @param subSysId
	 * @param roleId
	 * @param includeButton
	 *            是否包括按钮
	 * @return
	 */
	public List<XtModule> list(String subSysId, String roleId, boolean includeButton);
	
	/**
	 * 获取角色的模块Id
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
