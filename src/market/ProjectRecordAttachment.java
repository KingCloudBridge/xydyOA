package market;

public class ProjectRecordAttachment implements java.io.Serializable
{
    private static final long	serialVersionUID	= 1L;
    
    private Integer record_id;
    private Integer attach_id;
    private String attach_title; 
    private String file_name; 
    private String file_type;
    private byte[] file_content;
    
	public ProjectRecordAttachment()
	{
	}
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((record_id == null) ? 0 : record_id.hashCode());
		result = prime * result + ((attach_id == null) ? 0 : attach_id.hashCode());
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
		ProjectRecordAttachment other = (ProjectRecordAttachment) obj;
		if (record_id == null)
		{
			if (other.record_id != null)
				return false;
		} else if (!record_id.equals(other.record_id))
			return false;
		if (attach_id == null)
		{
			if (other.attach_id != null)
				return false;
		} else if (!attach_id.equals(other.attach_id))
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

	public Integer getAttach_id()
	{
		return attach_id;
	}

	public void setAttach_id(Integer attachId)
	{
		attach_id = attachId;
	}

	public String getAttach_title()
	{
		return attach_title;
	}

	public void setAttach_title(String attachTitle)
	{
		attach_title = attachTitle;
	}

	public String getFile_name()
	{
		return file_name;
	}

	public void setFile_name(String fileName)
	{
		file_name = fileName;
	}

	public String getFile_type()
	{
		return file_type;
	}

	public void setFile_type(String fileType)
	{
		file_type = fileType;
	}

	public byte[] getFile_content()
	{
		return file_content;
	}

	public void setFile_content(byte[] fileContent)
	{
		file_content = fileContent;
	}
}