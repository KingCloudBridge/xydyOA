package market;

import java.util.Date;

public class ProjectRecord implements java.io.Serializable
{
    private static final long	serialVersionUID	= 1L;
    
    private Integer record_id;
    private String prj_code;
    private Date record_time;
    private String record_emp; 
    private String record_content; 
    private String record_source;
    private String event_type;
    private String event_data;
    private Date event_time;
    private String event_desc;
    private String group_member_info;
    private Integer task_id;
    private String status;
    private Date last_message_time;
    private Integer message_frequency;
    private Integer frequency_flag;
    private String message_status;
    
	public ProjectRecord()
	{
	}
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((prj_code == null) ? 0 : prj_code.hashCode());
		result = prime * result + ((record_id == null) ? 0 : record_id.hashCode());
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
		ProjectRecord other = (ProjectRecord) obj;
		if (prj_code == null)
		{
			if (other.prj_code != null)
				return false;
		} else if (!prj_code.equals(other.prj_code))
			return false;
		if (record_id == null)
		{
			if (other.record_id != null)
				return false;
		} else if (!record_id.equals(other.record_id))
			return false;
		return true;
	}

	public Integer getRecord_id()
	{
		return record_id;
	}
	public void setRecord_id(Integer recordId)
	{
		record_id = recordId;
	}
	public String getPrj_code()
	{
		return prj_code;
	}
	public void setPrj_code(String prjCode)
	{
		prj_code = prjCode;
	}
	public Date getRecord_time()
	{
		return record_time;
	}
	public void setRecord_time(Date recordTime)
	{
		record_time = recordTime;
	}
	public String getRecord_emp()
	{
		return record_emp;
	}
	public void setRecord_emp(String recordEmp)
	{
		record_emp = recordEmp;
	}
	public String getRecord_content()
	{
		return record_content;
	}
	public void setRecord_content(String recordContent)
	{
		record_content = recordContent;
	}
	public String getRecord_source()
	{
		return record_source;
	}
	public void setRecord_source(String recordSource)
	{
		record_source = recordSource;
	}
	public String getEvent_type()
	{
		return event_type;
	}
	public void setEvent_type(String eventType)
	{
		event_type = eventType;
	}
	public String getEvent_data()
	{
		return event_data;
	}
	public void setEvent_data(String eventData)
	{
		event_data = eventData;
	}
	public Date getEvent_time()
	{
		return event_time;
	}
	public void setEvent_time(Date eventTime)
	{
		event_time = eventTime;
	}
	public String getEvent_desc()
	{
		return event_desc;
	}
	public void setEvent_desc(String eventDesc)
	{
		event_desc = eventDesc;
	}
	public String getGroup_member_info()
	{
		return group_member_info;
	}
	public void setGroup_member_info(String groupMemberInfo)
	{
		group_member_info = groupMemberInfo;
	}
	public Integer getTask_id()
	{
		return task_id;
	}
	public void setTask_id(Integer taskId)
	{
		task_id = taskId;
	}
	public String getStatus()
	{
		return status;
	}
	public void setStatus(String status)
	{
		this.status = status;
	}

	public Date getLast_message_time()
	{
		return last_message_time;
	}

	public void setLast_message_time(Date lastMessageTime)
	{
		last_message_time = lastMessageTime;
	}

	public Integer getMessage_frequency()
	{
		return message_frequency;
	}

	public void setMessage_frequency(Integer messageFrequency)
	{
		message_frequency = messageFrequency;
	}

	public Integer getFrequency_flag()
	{
		return frequency_flag;
	}

	public void setFrequency_flag(Integer frequencyFlag)
	{
		frequency_flag = frequencyFlag;
	}

	public String getMessage_status()
	{
		return message_status;
	}

	public void setMessage_status(String messageStatus)
	{
		message_status = messageStatus;
	}
}
