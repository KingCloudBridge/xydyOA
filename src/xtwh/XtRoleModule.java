package xtwh;

import java.io.Serializable;

/**
 * @author Administrator
 *
 */
public class XtRoleModule implements Serializable {
	//关系维护类
	private static final long serialVersionUID = 1L;
	private String subsys_id;
	private String role_id;
	private String module_id;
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
	public String getModule_id() {
		return module_id;
	}
	public void setModule_id(String moduleId) {
		module_id = moduleId;
	}

	@Override
	public int hashCode() {
		final int prime = 31;
		int result = 1;
		result = prime * result
				+ ((module_id == null) ? 0 : module_id.hashCode());
		result = prime * result + ((role_id == null) ? 0 : role_id.hashCode());
		result = prime * result
				+ ((subsys_id == null) ? 0 : subsys_id.hashCode());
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
		XtRoleModule other = (XtRoleModule) obj;
		if (module_id == null) {
			if (other.module_id != null)
				return false;
		} else if (!module_id.equals(other.module_id))
			return false;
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
		return true;
	}

}
