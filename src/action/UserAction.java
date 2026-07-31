package action;

import service.RoleService;
import service.UserService;
import util.JacksonUtil;
import util.ListBean;
import util.PageBean;
import xtwh.XtUser;

import com.opensymphony.xwork2.ActionSupport;

/**
 * 用户管理
 * 
 * @author fangshaolei 2013-8-27
 * 
 */
public class UserAction extends ActionSupport
{
	private static final long	serialVersionUID	= 1L;
	private String				subSysId			= "xydy";
	private String				roleId;
	private String[]			userIds;
	private String				username;
	private String				password;
	private String				newPassword;
	private int					start;
	private int					limit;
	private String				jsonString;
	private UserService			userService;
	private RoleService			roleService;
	
	/**
	 * 获取分页
	 */
	@SuppressWarnings("unchecked")
	public String getPage()
	{
		try
		{
			PageBean pageBean = userService.getPage(subSysId, start, limit);
			setJsonString(JacksonUtil.getJsonFromEntity(pageBean, null));
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString(JacksonUtil.getJsonFromEntity(new PageBean<XtUser>(0, null), null));
		}
		return SUCCESS;
	}
	
	/**
	 * 保存用户
	 */
	public String save()
	{
		try
		{
			XtUser user = (XtUser) JacksonUtil.getEntityFromJson(jsonString, XtUser.class, null);
			userService.save(user, roleId);
			setJsonString("{userId:" + user.getUser_id() + "}");
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/**
	 * 更新用户
	 */
	public String update()
	{
		try
		{
			XtUser user = (XtUser) JacksonUtil.getEntityFromJson(jsonString, XtUser.class, null);
			userService.update(user, roleId);
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/**
	 * 删除用户
	 */
	public String delete()
	{
		try
		{
			userService.delete(subSysId, userIds);
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	/**
	 * 检查用户是否可用
	 */
	public String checkUsername()
	{
		try
		{
			if (userService.checkUsername(subSysId, username))
			{
				setJsonString("{available: true}");
			} else
			{
				setJsonString("{available: false}");
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	/**
	 * 获取用户对应角色Id
	 */
	public String getRoleId()
	{
		try
		{
			String roleId = roleService.getRoleId(subSysId, username);
			if (roleId.equals(""))
			{
				setJsonString("{roleId: \"\"}");
			} else
			{
				setJsonString("{roleId: \"" + roleId + "\"}");
				
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	/** 按RoleId获取相应的用户 */
	public String byRoleId()
	{
		try
		{
			ListBean bean = new ListBean(userService.listByRoleId(subSysId, roleId));
			setJsonString(JacksonUtil.getJsonFromEntity(bean, null));
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	/** 修改密码 */
	public String modifyPwd()
	{
		try
		{
			int flag = userService.modifyPwd(username, password, newPassword);
			if (flag == 0)
			{
				setJsonString("{success:true}");
			} else
			{
				setJsonString("{success:false,errorno:" + flag + "}");
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	public void setUserService(UserService userService)
	{
		this.userService = userService;
	}
	
	public int getStart()
	{
		return start;
	}
	
	public void setStart(int start)
	{
		this.start = start;
	}
	
	public int getLimit()
	{
		return limit;
	}
	
	public void setLimit(int limit)
	{
		this.limit = limit;
	}
	
	public String getJsonString()
	{
		return jsonString;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	
	public String getSubSysId()
	{
		return subSysId;
	}
	
	public void setSubSysId(String subSysId)
	{
		this.subSysId = subSysId;
	}
	
	public String[] getUserIds()
	{
		return userIds;
	}
	
	public void setUserIds(String[] userIds)
	{
		this.userIds = userIds;
	}
	
	public String getUsername()
	{
		return username;
	}
	
	public void setUsername(String username)
	{
		this.username = username;
	}
	
	public void setRoleService(RoleService roleService)
	{
		this.roleService = roleService;
	}
	
	public void setRoleId(String roleId)
	{
		this.roleId = roleId;
	}
	
	public String getPassword()
	{
		return password;
	}
	
	public void setPassword(String password)
	{
		this.password = password;
	}
	
	public String getNewPassword()
	{
		return newPassword;
	}
	
	public void setNewPassword(String newPassword)
	{
		this.newPassword = newPassword;
	}
	
}
