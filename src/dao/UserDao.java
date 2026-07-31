package dao;

import java.util.List;
import util.PageBean;
import xtwh.XtRoleUser;
import xtwh.XtUser;

/**
 * 用户管理
 * 
 * @author fangshaolei 2012,08,03
 * 
 */
public interface UserDao
{
	
	/**
	 * 获取分页
	 * 
	 * @param subSysId
	 * @param start
	 * @param limit
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getPage(String subSysId, int start, int limit);
	
	/**
	 * 保存用户
	 * 
	 * @param user
	 * @return
	 */
	public Boolean save(XtUser user);
	
	/**
	 * 更新用户
	 * 
	 * @param user
	 */
	public void update(XtUser user);
	
	/**
	 * 根据用户名获取用户
	 * 
	 * @param username
	 * @return
	 */
	public XtUser get(String subSysId, String username);
	
	/**
	 * 根据工号查找用户
	 * 
	 * @param subSysId
	 * @param empCode
	 * @return
	 */
	public XtUser getByEmpCode(String subSysId, String empCode);
	
	/**
	 * 增加用户角色
	 * 
	 * @param xru
	 */
	public void addUserRole(XtRoleUser xru);
	
	/**
	 * 删除用户角色
	 * 
	 * @param subSysId
	 * @param userId
	 * @param roleId
	 * @return
	 */
	public void deleteUserRole(String subSysId, String[] userIds);
	
	/**
	 * 更新用户角色
	 * 
	 * @param xru
	 */
	public void updateUserRole(XtRoleUser xru);
	
	/** 按RoleId获取相应的用户 */
	public List<Object[]> listByRoleId(String subSysId, String roleId);
	
	/**
	 * 获取用户系统权限
	 * 
	 * @param userId
	 * @return
	 */
	public List<Object[]> getSusSysByUser(String userId);
	
	/**
	 * 检查用户是否属于某个子系统
	 * 
	 * @param subSysId
	 *            子系统ID
	 * @param userId
	 *            用户ID
	 * @return
	 */
	public boolean belongSubSys(String subSysId, String userId);
	
	/**
	 * 把用户从某个子系统中删除
	 * 
	 * @param subSysId
	 * @param userId
	 * @return
	 */
	public void deleteFromSubSys(String subSysId, String[] userIds);
	
	/**
	 * 授权人登陆
	 * 
	 * @param subSysId
	 * @param userId
	 * @param password
	 * @param moduleId
	 * @return
	 */
	public Integer getAuthorizeEmp(String subSysId, String userId, String password, String moduleId);
}
