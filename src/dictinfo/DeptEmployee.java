package dictinfo;

import java.util.ArrayList;
import java.util.List;

public class DeptEmployee implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	private String				code;
	private String				contact_weichat_no;
	private String				name;
	private String				parent_id;
	private boolean				leaf;
	private DeptEmployee		parent;
	private List<DeptEmployee>	children			= new ArrayList<DeptEmployee>();
	
	public String getCode()
	{
		return code;
	}
	
	public void setCode(String code)
	{
		this.code = code;
	}
	
	public String getContact_weichat_no()
	{
		return contact_weichat_no;
	}
	
	public void setContact_weichat_no(String contactWeichatNo)
	{
		contact_weichat_no = contactWeichatNo;
	}
	
	public String getName()
	{
		return name;
	}
	
	public void setName(String name)
	{
		this.name = name;
	}
	
	public String getParent_id()
	{
		return parent_id;
	}
	
	public void setParent_id(String parentId)
	{
		parent_id = parentId;
	}
	
	public boolean isLeaf()
	{
		return leaf;
	}
	
	public void setLeaf(boolean leaf)
	{
		this.leaf = leaf;
	}
	
	public DeptEmployee getParent()
	{
		return parent;
	}
	
	public void setParent(DeptEmployee parent)
	{
		this.parent = parent;
	}
	
	public List<DeptEmployee> getChildren()
	{
		return children;
	}
	
	public void setChildren(List<DeptEmployee> children)
	{
		this.children = children;
	}
	
}
