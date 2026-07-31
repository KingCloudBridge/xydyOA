package dictinfo;

public class CProjectTeamMember implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private String				team_code;
	private String				emp_code;
	private String				team_name;
	private String				role_desc;
	private String				py_code;
	private String				status;
	
	public CProjectTeamMember()
	{
	}
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((emp_code == null) ? 0 : emp_code.hashCode());
		result = prime * result + ((team_code == null) ? 0 : team_code.hashCode());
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
		CProjectTeamMember other = (CProjectTeamMember) obj;
		if (emp_code == null)
		{
			if (other.emp_code != null)
				return false;
		} else if (!emp_code.equals(other.emp_code))
			return false;
		if (team_code == null)
		{
			if (other.team_code != null)
				return false;
		} else if (!team_code.equals(other.team_code))
			return false;
		return true;
	}
	
	public String getTeam_code()
	{
		return team_code;
	}
	
	public void setTeam_code(String teamCode)
	{
		team_code = teamCode;
	}
	
	public String getEmp_code()
	{
		return emp_code;
	}
	
	public void setEmp_code(String empCode)
	{
		emp_code = empCode;
	}
	
	public String getTeam_name()
	{
		return team_name;
	}
	
	public void setTeam_name(String teamName)
	{
		team_name = teamName;
	}
	
	public String getRole_desc()
	{
		return role_desc;
	}
	
	public void setRole_desc(String roleDesc)
	{
		role_desc = roleDesc;
	}
	
	public String getPy_code()
	{
		return py_code;
	}
	
	public void setPy_code(String pyCode)
	{
		py_code = pyCode;
	}
	
	public String getStatus()
	{
		return status;
	}
	
	public void setStatus(String status)
	{
		this.status = status;
	}
	
}
