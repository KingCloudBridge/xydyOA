package dictinfo;

public class CAgencyEmployee implements java.io.Serializable
{
	/**
	 * 表c_authority实体类
	 * @author aaron
	 * @date : 2015-8-13 下午02:48:57
	 */
	private static final long	serialVersionUID	= 1L;

	private String 	emp_code;
	private String	agency_code;
	
	public CAgencyEmployee()
	{
	}

	public String getEmp_code() {
		return emp_code;
	}

	public void setEmp_code(String empCode) {
		emp_code = empCode;
	}

	public String getAgency_code() {
		return agency_code;
	}

	public void setAgency_code(String agencyCode) {
		agency_code = agencyCode;
	}

	
	
}