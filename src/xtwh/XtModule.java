package xtwh;

import java.util.ArrayList;
import java.util.List;

public class XtModule implements java.io.Serializable{
	//模块实体类
		private static final long serialVersionUID = 1L;
		private String subsys_id;
		private String module_id;
		private String module_desc;
		private String module_flag;
		private String parent_id;
		private boolean leaf;
		private String module_icon;
		private String run_flag;
		private XtModule parent;
		private List<XtModule> children = new ArrayList<XtModule>();
		
		public String getSubsys_id() {
			return subsys_id;
		}
		public void setSubsys_id(String subsysId) {
			subsys_id = subsysId;
		}
		public String getModule_id() {
			return module_id;
		}
		public void setModule_id(String moduleId) {
			module_id = moduleId;
		}
		public String getModule_desc() {
			return module_desc;
		}
		public void setModule_desc(String moduleDesc) {
			module_desc = moduleDesc;
		}
		public String getModule_flag() {
			return module_flag;
		}
		public void setModule_flag(String moduleFlag) {
			module_flag = moduleFlag;
			if(module_flag.equals("0")){
				setLeaf(false);
			}else{
				setLeaf(true);
			}
		}
		public String getParent_id() {
			return parent_id;
		}
		public void setParent_id(String parentId) {
			parent_id = parentId;
		}
		@Override
		public int hashCode() {
			final int prime = 31;
			int result = 1;
			result = prime * result
					+ ((module_id == null) ? 0 : module_id.hashCode());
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
			XtModule other = (XtModule) obj;
			if (module_id == null) {
				if (other.module_id != null)
					return false;
			} else if (!module_id.equals(other.module_id))
				return false;
			if (subsys_id == null) {
				if (other.subsys_id != null)
					return false;
			} else if (!subsys_id.equals(other.subsys_id))
				return false;
			return true;
		}
		public boolean getLeaf() {
			return leaf;
		}
		public void setLeaf(boolean leaf) {
			this.leaf = leaf;
		}
		public XtModule getParent() {
			return parent;
		}
		public void setParent(XtModule parent) {
			this.parent = parent;
		}
		public List<XtModule> getChildren() {
			return children;
		}
		public void setChildren(List<XtModule> children) {
			this.children = children;
		}
		public String getModule_icon() {
			return module_icon;
		}
		public void setModule_icon(String moduleIcon) {
			module_icon = moduleIcon;
		}
		public String getRun_flag() {
			return run_flag;
		}
		public void setRun_flag(String runFlag) {
			run_flag = runFlag;
		}
		
}
