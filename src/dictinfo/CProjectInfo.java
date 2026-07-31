package dictinfo;

import java.util.Date;

public class CProjectInfo implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private String				prj_code;
	private String				prj_name;
	private String				prj_alias;
	private String				hosp_code;
	private String				agent_code;
	private String				team_code;
	private Date				create_time;
	private String				py_code;
	private String				status;
	private String				reg_flag;
	
	public CProjectInfo()
	{
	}
	
	public String getPrj_code()
	{
		return prj_code;
	}
	
	public void setPrj_code(String prjCode)
	{
		prj_code = prjCode;
	}
	
	public String getPrj_name()
	{
		return prj_name;
	}
	
	public void setPrj_name(String prjName)
	{
		prj_name = prjName;
	}
	
	public String getPrj_alias()
	{
		return prj_alias;
	}
	
	public void setPrj_alias(String prjAlias)
	{
		prj_alias = prjAlias;
	}
	
	public String getHosp_code()
	{
		return hosp_code;
	}
	
	public void setHosp_code(String hospCode)
	{
		hosp_code = hospCode;
	}
	
	public String getAgent_code()
	{
		return agent_code;
	}
	
	public void setAgent_code(String agentCode)
	{
		agent_code = agentCode;
	}
	
	public String getTeam_code()
	{
		return team_code;
	}
	
	public void setTeam_code(String teamCode)
	{
		team_code = teamCode;
	}
	
	public Date getCreate_time()
	{
		return create_time;
	}
	
	public void setCreate_time(Date createTime)
	{
		create_time = createTime;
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
	
	public String getReg_flag()
	{
		return reg_flag;
	}
	
	public void setReg_flag(String regFlag)
	{
		reg_flag = regFlag;
	}
	
}
