package action;

import service.XtLogService;
import util.JacksonUtil;

import com.opensymphony.xwork2.ActionSupport;

/**
 * 系统业务操作日志
 * @author shiyiyong 2012,09,17
 *
 */
public class XtLogAction extends ActionSupport {
	
	private static final long serialVersionUID = 1L;
	
	private String empCode;
	private String startTime;
	private String endTime;
	
	private int start;
	private int limit;
	
	private String jsonString;
	
	private XtLogService xtLogService;
	
	public String list(){
		try {
			setJsonString(JacksonUtil.getJsonFromEntity(xtLogService.list(empCode, startTime, endTime, start, limit), null));
		} catch (Exception e) {
			e.printStackTrace();
		}
		
		return SUCCESS;
	}

	
	public String getEmpCode() {
		return empCode;
	}
	public void setEmpCode(String empCode) {
		this.empCode = empCode;
	}
	public String getStartTime() {
		return startTime;
	}

	public void setStartTime(String startTime) {
		this.startTime = startTime;
	}
	public String getEndTime() {
		return endTime;
	}
	public void setEndTime(String endTime) {
		this.endTime = endTime;
	}
	public int getStart() {
		return start;
	}
	public void setStart(int start) {
		this.start = start;
	}
	public int getLimit() {
		return limit;
	}
	public void setLimit(int limit) {
		this.limit = limit;
	}
	public String getJsonString() {
		return jsonString;
	}
	public void setJsonString(String jsonString) {
		this.jsonString = jsonString;
	}
	public void setXtLogService(XtLogService xtLogService) {
		this.xtLogService = xtLogService;
	}
}
