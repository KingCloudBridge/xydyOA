package action;

import java.util.HashMap;
import java.util.Map;

import net.sf.json.JSONObject;
import service.WorkLogsService;
import util.JacksonUtil;
import util.PageBean;
import com.opensymphony.xwork2.ActionSupport;
import dictinfo.WorkLogs;

/**
 * 系统业务操作日志
 * 
 * @author fangshaolei 2012,09,17
 * 
 */
public class WorkLogsAction extends ActionSupport
{
	
	private static final long	serialVersionUID	= 1L;
	
	private Integer						id;
	private int					start;
	private int					limit;
	private WorkLogs			workLogs;
	private String				jsonString;
	
	private WorkLogsService		workLogsService;
	//销售费用查询
	@SuppressWarnings("unchecked")
	public String feeList()
	{
		Map<String,String> map = new HashMap<String,String>();
		if(null!=jsonString&&!"".equals(jsonString))
		{
			//将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = workLogsService.getWorkLogFee(limit, start, map);
		jsonString = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(jsonString);
		return SUCCESS;
	}
	@SuppressWarnings("unchecked")
	public String list()
	{
		Map<String,String> map = new HashMap<String,String>();
		if(null!=jsonString&&!"".equals(jsonString))
		{
			//将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = workLogsService.getWorkLog(limit, start, map);
		jsonString = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(jsonString);
		return SUCCESS;
	}
	
	public String updateLog()
	{
		
		workLogs = (WorkLogs) JacksonUtil.getEntityFromJson(jsonString, WorkLogs.class, "yyyy-MM-dd");
		try
		{
			workLogsService.update(workLogs);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	public String deleteLog()
	{
		boolean flag = false;
		try
		{
			workLogsService.delLog(id);
			flag = true;
		} catch (Exception e)
		{
			e.printStackTrace();
		}
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	public int getStart()
	{
		return start;
	}
	
	public void setStart(int start)
	{
		this.start = start;
	}
	
	public int getLimit()
	{
		return limit;
	}
	
	public void setLimit(int limit)
	{
		this.limit = limit;
	}
	
	public String getJsonString()
	{
		return jsonString;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	
	public void setWorkLogsService(WorkLogsService workLogsService)
	{
		this.workLogsService = workLogsService;
	}

	public WorkLogs getWorkLogs()
	{
		return workLogs;
	}

	public void setWorkLogs(WorkLogs workLogs)
	{
		this.workLogs = workLogs;
	}

	public Integer getId()
	{
		return id;
	}

	public void setId(Integer id)
	{
		this.id = id;
	}

	
	
}
