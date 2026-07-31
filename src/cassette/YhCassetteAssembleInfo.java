package cassette;

import java.util.Date;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;
@JsonIgnoreProperties(ignoreUnknown = true)
public class YhCassetteAssembleInfo implements java.io.Serializable{
	private static final long serialVersionUID = 1L;
	private int asm_id;
	private String asm_no;
	private Date asm_date;
	private String asm_emp;
	private String asm_desc;
	private String asm_type;
	private String hosp_code;
	private String order_no;
	private String confirm_flag;
	private String confirm_emp;
	private Date confirm_date;
	public int getAsm_id()
	{
		return asm_id;
	}
	public void setAsm_id(int asmId)
	{
		asm_id = asmId;
	}
	public String getAsm_no()
	{
		return asm_no;
	}
	public void setAsm_no(String asmNo)
	{
		asm_no = asmNo;
	}
	public Date getAsm_date()
	{
		return asm_date;
	}
	public void setAsm_date(Date asmDate)
	{
		asm_date = asmDate;
	}
	public String getAsm_emp()
	{
		return asm_emp;
	}
	public void setAsm_emp(String asmEmp)
	{
		asm_emp = asmEmp;
	}
	public String getAsm_desc()
	{
		return asm_desc;
	}
	public void setAsm_desc(String asmDesc)
	{
		asm_desc = asmDesc;
	}
	public String getAsm_type()
	{
		return asm_type;
	}
	public void setAsm_type(String asmType)
	{
		asm_type = asmType;
	}
	public String getHosp_code()
	{
		return hosp_code;
	}
	public void setHosp_code(String hospCode)
	{
		hosp_code = hospCode;
	}
	public String getOrder_no()
	{
		return order_no;
	}
	public void setOrder_no(String orderNo)
	{
		order_no = orderNo;
	}
	public String getConfirm_flag()
	{
		return confirm_flag;
	}
	public void setConfirm_flag(String confirmFlag)
	{
		confirm_flag = confirmFlag;
	}
	public String getConfirm_emp()
	{
		return confirm_emp;
	}
	public void setConfirm_emp(String confirmEmp)
	{
		confirm_emp = confirmEmp;
	}
	public Date getConfirm_date()
	{
		return confirm_date;
	}
	public void setConfirm_date(Date confirmDate)
	{
		confirm_date = confirmDate;
	}
}
