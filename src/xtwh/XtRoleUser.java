package xtwh;

import java.io.Serializable;

public class XtRoleUser implements Serializable {
	private static final long serialVersionUID = 1L;
	private String subsys_id;
	private String role_id;
	private String user_id;	
		
	public String getSubsys_id() {
		return subsys_id;
	}
	public void setSubsys_id(String subsysId) {
		subsys_id = subsysId;
	}
	public String getRole_id() {
		return role_id;
	}
	public void setRole_id(String roleId) {
		role_id = roleId;
	}
	public String getUser_id() {
		return user_id;
	}
	public void setUser_id(String userId) {
		user_id = userId;
	}
	@Override
	public int hashCode() {
		final int prime = 31;
		int result = 1;
		result = prime * result + ((role_id == null) ? 0 : role_id.hashCode());
		result = prime * result
				+ ((subsys_id == null) ? 0 : subsys_id.hashCode());
		result = prime * result + ((user_id == null) ? 0 : user_id.hashCode());
		return result;
	}
	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		XtRoleUser other = (XtRoleUser) obj;
		if (role_id == null) {
			if (other.role_id != null)
				return false;
		} else if (!role_id.equals(other.role_id))
			return false;
		if (subsys_id == null) {
			if (other.subsys_id != null)
				return false;
		} else if (!subsys_id.equals(other.subsys_id))
			return false;
		if (user_id == null) {
			if (other.user_id != null)
				return false;
		} else if (!user_id.equals(other.user_id))
			return false;
		return true;
	}
	
}
