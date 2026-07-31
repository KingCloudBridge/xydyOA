package action;

import project.MessageRecord;
import service.MessageService;
import util.JacksonUtil;
import util.MessageUtil;
import util.PageBean;

import com.opensymphony.xwork2.ActionSupport;

/**
 * @消息发送Action
 * @author Pumbaa
 * @date 2015年10月14日11:21:18
 */

public class MessageAction extends ActionSupport
{
	private static final long serialVersionUID = 1L;
	private MessageService messageService;
	
	private String jsonString;
	private String id;
	private int limit;
	private int start;
	private MessageRecord messagerecord;
	private String empcode;
	private String fromdate;
	private String thrudate;
	
	// 获取历史列表(分页+条件)
	@SuppressWarnings("unchecked")
	public String getMessageRecordPage()
	{
		PageBean bean = messageService.getMessageRecordPage(limit, start, empcode, fromdate, thrudate);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}

	// 发送消息
	public String sendMessage()
	{
		if(MessageUtil.sendMessage(jsonString))
			setJsonString("{success:true}");
		else
			setJsonString("{success:false}");
		
		return SUCCESS;
	}
	
	// 取消待发送
	public String cancelScheduledMessage()
	{
		if(MessageUtil.cancelScheduledMessage(id))
			setJsonString("{success:true}");
		else
			setJsonString("{success:false}");
		
		return SUCCESS;
	}
	

	
	public void setMessageService(MessageService messageService)
	{
	    this.messageService = messageService;
	}
	
	public String getJsonString()
	{
		return jsonString;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}

	public String getId()
	{
		return id;
	}

	public void setId(String id)
	{
		this.id = id;
	}

	public int getLimit()
	{
		return limit;
	}

	public void setLimit(int limit)
	{
		this.limit = limit;
	}

	public int getStart()
	{
		return start;
	}

	public void setStart(int start)
	{
		this.start = start;
	}

	public MessageRecord getMessagerecord()
	{
		return messagerecord;
	}

	public void setMessagerecord(MessageRecord messagerecord)
	{
		this.messagerecord = messagerecord;
	}

	public String getEmpcode()
	{
		return empcode;
	}

	public void setEmpcode(String empcode)
	{
		this.empcode = empcode;
	}

	public String getFromdate()
	{
		return fromdate;
	}

	public void setFromdate(String fromdate)
	{
		this.fromdate = fromdate;
	}

	public String getThrudate()
	{
		return thrudate;
	}

	public void setThrudate(String thrudate)
	{
		this.thrudate = thrudate;
	}
}