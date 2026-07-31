package project;

import java.util.Date;

public class MessageRecord implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	public Integer message_id;
	public String message_type;
	public String message_content;
	public String send_emp;
	public String wechat_no;
	public String receive_emp;
	public Date occur_time;
	public Date send_time;
	public String status;
	
	public Integer getMessage_id()
	{
		return message_id;
	}
	public void setMessage_id(Integer messageId)
	{
		message_id = messageId;
	}
	public String getMessage_type()
	{
		return message_type;
	}
	public void setMessage_type(String messageType)
	{
		message_type = messageType;
	}
	public String getMessage_content()
	{
		return message_content;
	}
	public void setMessage_content(String messageContent)
	{
		message_content = messageContent;
	}
	public String getSend_emp()
	{
		return send_emp;
	}
	public void setSend_emp(String sendEmp)
	{
		send_emp = sendEmp;
	}
	
	public String getWechat_no()
	{
		return wechat_no;
	}
	public void setWechat_no(String wechatNo)
	{
		wechat_no = wechatNo;
	}
	public String getReceive_emp()
	{
		return receive_emp;
	}
	public void setReceive_emp(String receiveEmp)
	{
		receive_emp = receiveEmp;
	}
	public Date getOccur_time()
	{
		return occur_time;
	}
	public void setOccur_time(Date occurTime)
	{
		occur_time = occurTime;
	}
	public Date getSend_time()
	{
		return send_time;
	}
	public void setSend_time(Date sendTime)
	{
		send_time = sendTime;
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