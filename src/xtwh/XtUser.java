package xtwh;

import java.io.Serializable;

public class XtUser implements Serializable
{
	// 角色实体类
	private static final long	serialVersionUID	= 1L;
	
	private String				subsys_id;
	private String				user_id;
	private String				user_mi;
	private String				pass_word;
	
	public XtUser()
	{
	}
	
	public XtUser(String subsysId, String userId, String userMi, String passWord)
	{
		subsys_id = subsysId;
		user_id = userId;
		user_mi = userMi;
		pass_word = passWord;
	}
	
	public String getSubsys_id()
	{
		return subsys_id;
	}
	
	public void setSubsys_id(String subsysId)
	{
		subsys_id = subsysId;
	}
	
	public String getUser_id()
	{
		return user_id;
	}
	
	public void setUser_id(String userId)
	{
		user_id = userId;
	}
	
	public String getUser_mi()
	{
		return user_mi;
	}
	
	public void setUser_mi(String userMi)
	{
		user_mi = userMi;
	}
	
	public String getPass_word()
	{
		return pass_word;
	}
	
	public void setPass_word(String passWord)
	{
		pass_word = passWord;
	}
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((subsys_id == null) ? 0 : subsys_id.hashCode());
		result = prime * result + ((user_id == null) ? 0 : user_id.hashCode());
		return result;
	}
	
	@Override
	public boolean equals(Object obj)
	{
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		XtUser other = (XtUser) obj;
		if (subsys_id == null)
		{
			if (other.subsys_id != null)
				return false;
		} else if (!subsys_id.equals(other.subsys_id))
			return false;
		if (user_id == null)
		{
			if (other.user_id != null)
				return false;
		} else if (!user_id.equals(other.user_id))
			return false;
		return true;
	}
	
}
