package service;

import java.util.List;
import util.PageBean;
import xtwh.XtUser;

/**
 * 用户管理
 * 
 * @author shiyiyong 2012,08,03
 * 
 */
public interface UserService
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
	 * @param roleId
	 */
	public Boolean save(XtUser user, String roleId);
	
	/**
	 * 保存用户
	 * 
	 * @param user
	 * @param roleId
	 */
	public Boolean update(XtUser user, String roleId);
	
	/**
	 * 删除用户
	 * 
	 * @param subSysId
	 * @param userIds
	 */
	public void delete(String subSysId, String[] userIds);
	
	/**
	 * 检查用户名是否被占用
	 * 
	 * @param username
	 */
	public Boolean checkUsername(String subSysId, String username);
	
	/**
	 * 根据用户取得用户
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
	
	/** 按RoleId获取相应的用户 */
	public List<Object[]> listByRoleId(String subSysId, String roleId);
	
	/**
	 * 修改用户密码
	 * 
	 * @param newPassword
	 */
	public int modifyPwd(String username, String password, String newPassword);
	
	/**
	 * 获取用户系统权限
	 * 
	 * @param userId
	 * @return
	 */
	public List<Object[]> getSusSysByUser(String userId);
	
	/**
	 * 获取角色Id
	 * 
	 * @param subSysId
	 * @param userId
	 * @return
	 */
	public String getRoleId(String subSysId, String userId);
	
	/**
	 * 验证用户密码
	 * 
	 * @param userId
	 * @param password
	 * @return
	 */
	public boolean checkPassword(String userId, String password);
	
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
