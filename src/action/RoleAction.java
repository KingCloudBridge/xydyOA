package action;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import service.ModuleService;
import service.RoleService;
import util.JacksonUtil;
import xtwh.XtModule;
import xtwh.XtRole;

import com.opensymphony.xwork2.ActionSupport;

/**
 * 角色管理
 * 
 * @author fangshaolei 2012,08,08
 * 
 */
public class RoleAction extends ActionSupport
{
	private String		subSysId	= "xydy";
	private String		roleId;
	private String[]	roleIds;
	private String[]	moduleIds;
	private String		jsonString;
	
	public String list()
	{
		
		try
		{
			Map<String, List<XtRole>> result = new HashMap<String, List<XtRole>>();
			result.put("result", roleService.list(subSysId));
			setJsonString(JacksonUtil.getJsonFromEntity(result, null));
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/**
	 * 角色的模块列表
	 */
	public String getModule()
	{
		try
		{
			Map<String, List<XtModule>> result = new HashMap<String, List<XtModule>>();
			result.put("result", moduleService.list(subSysId, roleId, true));
			setJsonString(JacksonUtil.getJsonFromEntity(result, null));
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/**
	 * 获取角色模块ID
	 */
	public String getModuleId()
	{
		try
		{
			Map<String, String[]> moduleIds = new HashMap<String, String[]>();
			moduleIds.put(subSysId, moduleService.getModuleIds(subSysId, roleId));
			// moduleIds.put("xydy", moduleService.getModuleIds("xydy",
			// roleId));
			setJsonString(JacksonUtil.getJsonFromEntity(moduleIds, null));
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/**
	 * 保存角色
	 */
	public String save()
	{
		try
		{
			XtRole role = (XtRole) JacksonUtil.getEntityFromJson(getJsonString(), XtRole.class, null);
			roleService.save(role);
			setJsonString("{roleId:" + role.getRole_id() + "}");
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/**
	 * 更新角色
	 */
	public String update()
	{
		try
		{
			XtRole role = (XtRole) JacksonUtil.getEntityFromJson(getJsonString(), XtRole.class, null);
			roleService.update(role);
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/** 编辑角色模块 */
	public String editRoleModule()
	{
		try
		{
			roleService.editRoleModule(subSysId, roleId, moduleIds);
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/**
	 * 删除角色
	 */
	public String delete()
	{
		try
		{
			roleService.delete(subSysId, roleIds);
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	private static final long	serialVersionUID	= 1L;
	private RoleService			roleService;
	private ModuleService		moduleService;
	
	public void setRoleService(RoleService roleService)
	{
		this.roleService = roleService;
	}
	
	public String getJsonString()
	{
		return jsonString;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	
	public void setModuleService(ModuleService moduleService)
	{
		this.moduleService = moduleService;
	}
	
	public String getSubSysId()
	{
		return subSysId;
	}
	
	public void setSubSysId(String subSysId)
	{
		this.subSysId = subSysId;
	}
	
	public String getRoleId()
	{
		return roleId;
	}
	
	public void setRoleId(String roleId)
	{
		this.roleId = roleId;
	}
	
	public String[] getRoleIds()
	{
		return roleIds;
	}
	
	public void setRoleIds(String[] roleIds)
	{
		this.roleIds = roleIds;
	}
	
	public String[] getModuleIds()
	{
		return moduleIds;
	}
	
	public void setModuleIds(String[] moduleIds)
	{
		this.moduleIds = moduleIds;
	}
	
}
