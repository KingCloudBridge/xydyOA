package dictinfo;

import java.util.Date;

public class CContractAttachment implements java.io.Serializable
{
	/**
	 * 表c_contractattachment实体类
	 * @author Pumbaa
	 * 2015-6-2 11:09:05
	 */
	private static final long	serialVersionUID	= 1L;
	
	private String contract_code;
	private Integer item_id;
	private String contract_title;
	private String file_name;
	private String file_type;
	private Integer file_size;
	private byte[] file_content;
	private Date create_time;
	private String create_emp;
	
	public CContractAttachment()
	{
	}
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((contract_code == null) ? 0 : contract_code.hashCode());
		result = prime * result + ((item_id == null) ? 0 : item_id.hashCode());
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
		CContractAttachment other = (CContractAttachment) obj;
		if (contract_code == null)
		{
			if (other.contract_code != null)
				return false;
		} else if (!contract_code.equals(other.contract_code))
			return false;
		if (item_id == null)
		{
			if (other.item_id != null)
				return false;
		} else if (!item_id.equals(other.item_id))
			return false;
		return true;
	}

	public String getContract_code()
	{
		return contract_code;
	}

	public void setContract_code(String contractCode)
	{
		contract_code = contractCode;
	}

	public Integer getItem_id()
	{
		return item_id;
	}

	public void setItem_id(Integer itemId)
	{
		item_id = itemId;
	}

	public String getContract_title()
	{
		return contract_title;
	}

	public void setContract_title(String contractTitle)
	{
		contract_title = contractTitle;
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

	public Integer getFile_size()
	{
		return file_size;
	}

	public void setFile_size(Integer fileSize)
	{
		file_size = fileSize;
	}

	public byte[] getFile_content()
	{
		return file_content;
	}

	public void setFile_content(byte[] fileContent)
	{
		file_content = fileContent;
	}

	public Date getCreate_time()
	{
		return create_time;
	}

	public void setCreate_time(Date createTime)
	{
		create_time = createTime;
	}

	public String getCreate_emp()
	{
		return create_emp;
	}

	public void setCreate_emp(String createEmp)
	{
		create_emp = createEmp;
	}
}