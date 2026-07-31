package action;

import java.util.List;
import service.SystemParamsService;
import util.JacksonUtil;
import com.opensymphony.xwork2.ActionSupport;

public class SystemParamsAction extends ActionSupport
{
	
	/**
	 * 系统各个功能块参数配置
	 */
	private static final long	serialVersionUID	= 1L;
	private String				jsonString			= "";
	private String				code;
	private String				runFlag;
	private SystemParamsService	sysParamsService;
	
	/**
	 * 获得列表
	 * 
	 * @return
	 */
	public String getSysParams()
	{
		List<Object[]> list = sysParamsService.getSystemParams("xydy");
		String json = JacksonUtil.getJsonFromEntity(list, null).toString();
		this.setJsonString(json);
		return SUCCESS;
	}
	
	/**
	 * 更新应行状态
	 * 
	 * @return
	 */
	public String updateParamsRunFlag()
	{
		if (sysParamsService.updateParamsRunFlag(code, runFlag))
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
			
		}
		return SUCCESS;
	}
	
	/**
	 * 查询应行状态
	 * 
	 * @return
	 */
	public String getParamsRunFlag()
	{
		this.setJsonString(sysParamsService.getParamsRunFlag(code));
		return SUCCESS;
	}
	
	public String getJsonString()
	{
		return jsonString;
	}
	
	public String getCode()
	{
		return code;
	}
	
	public void setCode(String code)
	{
		this.code = code;
	}
	
	public String getRunFlag()
	{
		return runFlag;
	}
	
	public void setRunFlag(String runFlag)
	{
		this.runFlag = runFlag;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	
	public void setSysParamsService(SystemParamsService sysParamsService)
	{
		this.sysParamsService = sysParamsService;
	}
	
}
