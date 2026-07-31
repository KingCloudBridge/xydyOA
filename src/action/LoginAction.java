package action;

import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import net.sf.json.JSONObject;

import org.apache.log4j.Logger;
import org.apache.struts2.ServletActionContext;
import service.ModuleService;
import service.RoleService;
import service.SystemParamsService;
import service.UserService;
import util.JacksonUtil;
import util.PwdEncoder;
import xtwh.XtModule;
import xtwh.XtUser;
import com.opensymphony.xwork2.ActionSupport;
import dao.ZdDao;
import dictinfo.XtDept;
import dictinfo.XtEmployee;
public class LoginAction extends ActionSupport
{
	
	private static final long	serialVersionUID	= 1L;
	private static final Logger	log					= Logger.getLogger(LoginAction.class);
	private String				subSysId			= "xydy";
	private String				userId;
	private String				roleId;
	private String				password;
	private String				moduleId;
	private String				jsonString;
	private PwdEncoder			md5Encoder;
	private UserService			userService;
	private ModuleService		moduleService;
	private RoleService			roleService;
	private SystemParamsService	sysParamsService;
	private ZdDao				zdDao;
	
	/** 用户登录 */
	public String login()
	{
		try
		{
			XtUser user = userService.get(subSysId, userId);
			if (md5Encoder.isPasswordValid(user.getPass_word(), password))
			{
				HttpSession session = ServletActionContext.getRequest().getSession();
				List<Object[]> hasSys = userService.getSusSysByUser(userId);
				// 保存登录信息到Session
				Map<String, String> auth = new HashMap<String, String>();
				auth.put("HASSUBSYS", JacksonUtil.getJsonFromEntity(hasSys, null));
				auth.put("USERID", userId);
				auth.put("EMPCODE", user.getUser_mi());
				XtEmployee zje = zdDao.getEmployee(user.getUser_mi());
				if (null != zje)
				{
					auth.put("EMPNAME", zje.getName());
					XtDept zjd = zdDao.getDeptInfo(zje.getDept_code());
					if (null != zjd)
					{
						auth.put("DEPTCODE", zje.getDept_code());
						auth.put("DEPTNAME", zjd.getName());
					}
				}
				auth.put("SESSIONID", session.getId());
				session.setAttribute("AUTH_KEY", auth);
				setJsonString("{success: true, hasSubSys: " + JacksonUtil.getJsonFromEntity(hasSys, null) + "}");
				log.info("用户: " + userId + ", 员工姓名：" + zje.getName() + " 登录验证成功");
			} else
			{
				log.info("用户:" + userId + "登录验证失败，可能用户名称或者密码错误！");
				setJsonString("{success:false}");
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	/** 切换子系统 */
	@SuppressWarnings("unchecked")
	public String switchSubSys()
	{
		try
		{
			HttpSession session = ServletActionContext.getRequest().getSession();
			Map<String, String> auth = (Map<String, String>) session.getAttribute("AUTH_KEY");
			// 记录当前登录系统
			auth.put("SUBSYS", subSysId);
			// 当前子系统对应的角色
			String roleId = roleService.getRoleId(subSysId, auth.get("USERID"));
			auth.put("ROLEID", roleId);
			// 当前登录子系统和xydy的模块ID
			Map<String, String[]> moduleIds = new HashMap<String, String[]>();
			moduleIds.put(subSysId, moduleService.getModuleIds(subSysId, auth.get("ROLEID")));
			auth.put("MODULEIDS", JacksonUtil.getJsonFromEntity(moduleIds, null));
			// 功能参数配置
			Map<String, Map<String, String>> sysParams = new LinkedHashMap<String, Map<String, String>>();
			Map<String, String> paramsMap = new LinkedHashMap<String, String>();
			List<Object[]> params_list = sysParamsService.getSystemParams(subSysId);
			for (Object[] params : params_list)
			{
				paramsMap.put(params[1].toString(), params[3].toString());
			}
			sysParams.put(subSysId, paramsMap);
			session.setAttribute("SYSTEMPARAMS", sysParams);
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success: false}");
		}
		setJsonString("{success: true}");
		return SUCCESS;
	}
	
	/** 退出系统 */
	public String logout()
	{
		ServletActionContext.getRequest().getSession().invalidate();
		return SUCCESS;
	}
	
	/** 　获取登录用户功能树　 */
	public String getModuleTree()
	{
		try
		{
			long startTime = System.currentTimeMillis();
			List<XtModule> roots = moduleService.getRootModule(subSysId, roleId, false);
			setJsonString(JacksonUtil.getJsonFromEntity(roots, null));
			System.out.println(this.getJsonString());
			log.info("获取系统功能树时间：" + (System.currentTimeMillis() - startTime) + "ms");
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	/** 获取登录用户的信息 */
	@SuppressWarnings("unchecked")
	public String getLoginInfo()
	{
		try
		{
			HttpServletRequest request = ServletActionContext.getRequest();
			Map<String, String> auth = (Map<String, String>) request.getSession().getAttribute("AUTH_KEY");
			Map<String, Map<String, String>> profiles = (Map<String, Map<String, String>>) request.getSession().getAttribute("PROFILE");
			Map<String, Map<String, String>> sysParams = (Map<String, Map<String, String>>) request.getSession().getAttribute("SYSTEMPARAMS");
			if (auth != null && request.getSession().getId().equals(auth.get("SESSIONID")))
			{
				setJsonString("{success:true, auth: " + JacksonUtil.getJsonFromEntity(auth, null) + ", profiles: "
						+ JacksonUtil.getJsonFromEntity(profiles, null) + ",sysParams:" + JacksonUtil.getJsonFromEntity(sysParams, null) + "}");
			} else
			{
				setJsonString("{success:false}");
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			log.error("获取用户信息失败");
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	/** 审核人登录 */
	@SuppressWarnings("unchecked")
	public String auditLogin()
	{
		try
		{
			XtUser user = userService.get(subSysId, userId);
			if (user != null && md5Encoder.isPasswordValid(user.getPass_word(), password))
			{
				HttpServletRequest request = ServletActionContext.getRequest();
				Map<String, String> auth = (Map<String, String>) request.getSession().getAttribute("AUTH_KEY");
				XtEmployee zje = zdDao.getEmployee(user.getUser_mi());
				if (null != zje)
				{
					auth.put("EMPSN", user.getUser_mi());
					auth.put("EMPNAME", zje.getName());
				}
				setJsonString("{success:true, auth: " + JacksonUtil.getJsonFromEntity(auth, null) + "}");
			} else
			{
				setJsonString("{success:false}");
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	/** 检测用户是否在进行操作 */
	@SuppressWarnings("unchecked")
	public String checkRunning()
	{
		HttpServletRequest request = ServletActionContext.getRequest();
		Map<String, String> auth = (Map<String, String>) request.getSession().getAttribute("AUTH_KEY");
		if (auth != null && request.getSession().getId().equals(auth.get("SESSIONID")))
		{
			setJsonString("{success:true,isRunning:true}");
		} else
		{
			setJsonString("{success:true,isRunning:false}");
		}
		return SUCCESS;
	}
	
	/** 授权人登陆 */
	public String authorizeEmp()
	{
		try
		{
			XtUser user = userService.get(subSysId, userId);
			if (user != null && md5Encoder.isPasswordValid(user.getPass_word(), password))
			{
				int count = userService.getAuthorizeEmp(subSysId, userId, user.getPass_word(), moduleId);
				if (count == 1)
				{
					setJsonString("{success:true}");
				} else
				{
					setJsonString("{success:false}");
				}
			} else
			{
				setJsonString("{success:false}");
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	//微信小程序登录
	public String wxLogin(){
		try
		{
//			Map<String, String> map = new HashMap<String, String>();
//			if (null != jsonString && !"".equals(jsonString)) {
//				// 将前台传过来的字符串参数放进map里面
//				JSONObject jasonObject = JSONObject.fromObject(jsonString);
//				map = (Map) jasonObject;
//			}
//			String userId = map.get("userId");
//			String password = map.get("password");
			XtUser user = userService.get("xydy", userId);
			if (md5Encoder.isPasswordValid(user.getPass_word(), password))
			{
				HttpSession session = ServletActionContext.getRequest().getSession();
				List<Object[]> hasSys = userService.getSusSysByUser(userId);
				// 保存登录信息到Session
				Map<String, String> auth = new HashMap<String, String>();
				auth.put("HASSUBSYS", JacksonUtil.getJsonFromEntity(hasSys, null));
				auth.put("USERID", userId);
				auth.put("EMPCODE", user.getUser_mi());
				XtEmployee zje = zdDao.getEmployee(user.getUser_mi());
				if (null != zje)
				{
					auth.put("EMPNAME", zje.getName());
					XtDept zjd = zdDao.getDeptInfo(zje.getDept_code());
					if (null != zjd)
					{
						auth.put("DEPTCODE", zje.getDept_code());
						auth.put("DEPTNAME", zjd.getName());
					}
				}
				auth.put("SESSIONID", session.getId());
				session.setAttribute("AUTH_KEY", auth);
				setJsonString("{success: true, hasSubSys: " + JacksonUtil.getJsonFromEntity(hasSys, null) + "}");
				log.info("用户: " + userId + ", 员工姓名：" + zje.getName() + " 登录验证成功");
			} else
			{
				log.info("用户:" + userId + "登录验证失败，可能用户名称或者密码错误！");
				setJsonString("{success:false}");
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	public String getSubSysId()
	{
		return subSysId;
	}
	
	public void setSubSysId(String subSysId)
	{
		this.subSysId = subSysId;
	}
	
	public String getUserId()
	{
		return userId;
	}
	
	public void setUserId(String userId)
	{
		this.userId = userId;
	}
	
	public String getPassword()
	{
		return password;
	}
	
	public void setPassword(String password)
	{
		this.password = password;
	}
	
	public String getJsonString()
	{
		return jsonString;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	
	public void setUserService(UserService userService)
	{
		this.userService = userService;
	}
	
	public void setModuleService(ModuleService moduleService)
	{
		this.moduleService = moduleService;
	}
	
	public void setRoleService(RoleService roleService)
	{
		this.roleService = roleService;
	}
	
	public void setMd5Encoder(PwdEncoder md5Encoder)
	{
		this.md5Encoder = md5Encoder;
	}
	
	public String getRoleId()
	{
		return roleId;
	}
	
	public void setRoleId(String roleId)
	{
		this.roleId = roleId;
	}
	
	public void setSysParamsService(SystemParamsService sysParamsService)
	{
		this.sysParamsService = sysParamsService;
	}
	
	public String getModuleId()
	{
		return moduleId;
	}
	
	public void setModuleId(String moduleId)
	{
		this.moduleId = moduleId;
	}
	
	public void setZdDao(ZdDao zdDao)
	{
		this.zdDao = zdDao;
	}
	
}
