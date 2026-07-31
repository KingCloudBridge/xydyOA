package xtwh;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

public class XtRole implements Serializable {
	//角色实体类
	private static final long serialVersionUID = 1L;
	private String subsys_id;
	private String role_id;
    private String role_name;
    private String role_desc;
    
    private List<XtModule> ModuleInfoList=new ArrayList<XtModule>();
        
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
	public String getRole_name() {
		return role_name;
	}
	public void setRole_name(String roleName) {
		role_name = roleName;
	}
	public String getRole_desc() {
		return role_desc;
	}
	public void setRole_desc(String roleDesc) {
		role_desc = roleDesc;
	}

	public List<XtModule> getModuleInfoList() {
		return ModuleInfoList;
	}
	public void setModuleInfoList(List<XtModule> moduleInfoList) {
		ModuleInfoList = moduleInfoList;
	}
	
	@Override
	public int hashCode() {
		final int prime = 31;
		int result = 1;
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
		XtRole other = (XtRole) obj;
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
