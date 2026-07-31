package dictinfo;

public class CAgencyContact implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private String agency_code;
    private String contact_code;
    private String status;
    private String memo;
    
    public CAgencyContact(){
    }
    
    @Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((agency_code == null) ? 0 : agency_code.hashCode());
		result = prime * result + ((contact_code == null) ? 0 : contact_code.hashCode());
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
		CAgencyContact other = (CAgencyContact) obj;
		if (agency_code == null)
		{
			if (other.agency_code != null)
				return false;
		} else if (!agency_code.equals(other.agency_code))
			return false;
		if (contact_code == null)
		{
			if (other.contact_code != null)
				return false;
		} else if (!contact_code.equals(other.contact_code))
			return false;
		return true;
	}

	public CAgencyContact(String agencyCode, String contactCode, String status,
			String memo)
	{
		agency_code = agencyCode;
		contact_code = contactCode;
		this.status = status;
		this.memo = memo;
	}

	public String getAgency_code() {
		return agency_code;
	}

	public void setAgency_code(String agencyCode) {
		agency_code = agencyCode;
	}

	public String getContact_code() {
		return contact_code;
	}

	public void setContact_code(String contactCode) {
		contact_code = contactCode;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getMemo() {
		return memo;
	}

	public void setMemo(String memo) {
		this.memo = memo;
	}
    
}