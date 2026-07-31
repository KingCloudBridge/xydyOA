package dictinfo;

public class CAuthority implements java.io.Serializable
{
	/**
	 * 表c_authority实体类
	 * @author aaron
	 * @date : 2015-8-6 下午02:48:57
	 */
	private static final long	serialVersionUID	= 1L;

	private String 	manager_code;
	private String	emp_code;
	
	public CAuthority()
	{
	}

	public String getManager_code() {
		return manager_code;
	}

	public void setManager_code(String managerCode) {
		manager_code = managerCode;
	}

	public String getEmp_code() {
		return emp_code;
	}

	public void setEmp_code(String empCode) {
		emp_code = empCode;
	}
	
	
}