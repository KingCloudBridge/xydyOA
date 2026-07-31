package service;

import java.util.List;
import org.springframework.dao.DataAccessException;
import dao.RoleDao;
import dao.UserDao;
import util.Md5PwdEncoder;
import util.PageBean;
import xtwh.XtRoleUser;
import xtwh.XtUser;

public class UserServiceImp implements UserService
{
	
	private UserDao			userDao;
	private RoleDao			roleDao;
	private Md5PwdEncoder	md5Encoder;
	
	public void setUserDao(UserDao userDao)
	{
		this.userDao = userDao;
	}
	
	public void setRoleDao(RoleDao roleDao)
	{
		this.roleDao = roleDao;
	}
	
	public void setMd5Encoder(Md5PwdEncoder md5Encoder)
	{
		this.md5Encoder = md5Encoder;
	}
	
	@SuppressWarnings("unchecked")
	@Override
	public PageBean getPage(String subSysId, int start, int limit)
	{
		return userDao.getPage(subSysId, start, limit);
	}
	
	@Override
	public void delete(String subSysId, String[] userIds)
	{
		userDao.deleteUserRole(subSysId, userIds);
		userDao.deleteFromSubSys(subSysId, userIds);
	}
	
	@Override
	public Boolean save(XtUser user, String roleId)
	{
		user.setPass_word(md5Encoder.encodePassword(user.getPass_word()));
		// userDao.addUserRole(user.getSubsys_id(), user.getUser_id(), roleId);
		XtRoleUser xru = new XtRoleUser();
		xru.setSubsys_id(user.getSubsys_id());
		xru.setRole_id(roleId);
		xru.setUser_id(user.getUser_id());
		userDao.addUserRole(xru);
		if (get(user.getSubsys_id(), user.getUser_id()) == null)
		{
			userDao.save(user);
		}
		return true;
	}
	
	@Override
	public Boolean update(XtUser user, String roleId)
	{
		String originalId = roleDao.getRoleId(user.getSubsys_id(), user.getUser_id());
		
		
//		if (originalId.equals(""))
//		{
//			XtRoleUser xru = new XtRoleUser();
//			xru.setSubsys_id(user.getSubsys_id());
//			xru.setRole_id(roleId);
//			xru.setUser_id(user.getUser_id());
//			userDao.addUserRole(xru);
//		} else
//		{
//			if (!originalId.equals(roleId))
//			{
//				XtRoleUser xru = new XtRoleUser();
//				xru.setSubsys_id(user.getSubsys_id());
//				xru.setRole_id(roleId);
//				xru.setUser_id(user.getUser_id());
//				userDao.updateUserRole(xru);
//			}
//		}
		XtRoleUser xru = new XtRoleUser();
		xru.setSubsys_id(user.getSubsys_id());
		xru.setRole_id(roleId);
		xru.setUser_id(user.getUser_id());
		if(originalId.equals(""))
		{
			userDao.addUserRole(xru);
		}
		else if(!originalId.equals(roleId))
		{
			userDao.deleteUserRole(user.getSubsys_id(), new String[]{user.getUser_id()});
			userDao.addUserRole(xru);
		}
		
		
		
		
		
		XtUser tmpUser = userDao.get(user.getSubsys_id(), user.getUser_id());
		if (user.getPass_word() != null && !user.getPass_word().equals(""))
		{
			tmpUser.setPass_word(md5Encoder.encodePassword(user.getPass_word()));
		}
		tmpUser.setUser_mi(user.getUser_mi());
		userDao.update(tmpUser);
		return true;
	}
	
	@Override
	public Boolean checkUsername(String subSysId, String username)
	{
		if (get(subSysId, username) == null)
		{
			return true;
		} else if (!userDao.belongSubSys(subSysId, username))
		{
			return true;
		}
		return false;
	}
	
	@Override
	public XtUser get(String subSysId, String username)
	{
		return userDao.get(subSysId, username);
	}
	
	/**
	 * 根据工号查找用户
	 * 
	 * @param subSysId
	 * @param empCode
	 * @return
	 */
	public XtUser getByEmpCode(String subSysId, String empCode)
	{
		return userDao.getByEmpCode(subSysId, empCode);
	}
	
	@Override
	public List<Object[]> listByRoleId(String subSysId, String roleId)
	{
		return userDao.listByRoleId(subSysId, roleId);
	}
	
	@Override
	public int modifyPwd(String username, String password, String newPassword)
	{
		try
		{
			XtUser user = userDao.get("xydy", username);
			if (user != null && !md5Encoder.isPasswordValid(user.getPass_word(), password))
			{
				return -1;
			} else
			{
				user.setPass_word(md5Encoder.encodePassword(newPassword));
				userDao.update(user);
				return 0;
			}
			
		} catch (DataAccessException e)
		{
			throw e;
		} catch (Exception e)
		{
			e.printStackTrace();
			return -2;
		}
	}
	
	/**
	 * 获取用户系统权限
	 * 
	 * @param userId
	 * @return
	 */
	@Override
	public List<Object[]> getSusSysByUser(String userId)
	{
		return userDao.getSusSysByUser(userId);
	}
	
	public String getRoleId(String subSysId, String userId)
	{
		return roleDao.getRoleId(subSysId, userId);
	}
	
	/**
	 * 验证用户密码
	 * 
	 * @param userId
	 * @param password
	 * @return
	 */
	@Override
	public boolean checkPassword(String empCode, String password)
	{
		XtUser user = getByEmpCode("xydy", empCode);
		if (user == null)
		{
			return false;
		}
		return md5Encoder.isPasswordValid(user.getPass_word(), password);
	}
	
	public Integer getAuthorizeEmp(String subSysId, String userId, String password, String moduleId)
	{
		return userDao.getAuthorizeEmp(subSysId, userId, password, moduleId);
	}
}
