package dictinfo;

import java.util.Date;

public class CAgencyQulification implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private String agency_code;
	private Integer qulification_id;
	private String qulification_title;
	private byte[] qulification_img;
	private Date create_time;
	
	public CAgencyQulification()
	{
	}
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((agency_code == null) ? 0 : agency_code.hashCode());
		result = prime * result + ((qulification_id == null) ? 0 : qulification_id.hashCode());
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
		CAgencyQulification other = (CAgencyQulification) obj;
		if (agency_code == null)
		{
			if (other.agency_code != null)
				return false;
		} else if (!agency_code.equals(other.agency_code))
			return false;
		if (qulification_id == null)
		{
			if (other.qulification_id != null)
				return false;
		} else if (!qulification_id.equals(other.qulification_id))
			return false;
		return true;
	}

	public String getAgency_code() {
		return agency_code;
	}

	public void setAgency_code(String agencyCode) {
		agency_code = agencyCode;
	}

	public Integer getQulification_id() {
		return qulification_id;
	}

	public void setQulification_id(Integer qulificationId) {
		qulification_id = qulificationId;
	}

	public String getQulification_title() {
		return qulification_title;
	}

	public void setQulification_title(String qulificationTitle) {
		qulification_title = qulificationTitle;
	}

	public byte[] getQulification_img() {
		return qulification_img;
	}

	public void setQulification_img(byte[] qulificationImg) {
		qulification_img = qulificationImg;
	}

	public Date getCreate_time() {
		return create_time;
	}

	public void setCreate_time(Date createTime) {
		create_time = createTime;
	}
	
}