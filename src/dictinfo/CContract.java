package dictinfo;

import java.math.BigDecimal;
import java.util.Date;

public class CContract implements java.io.Serializable
{
	/**
	 * 表c_contract实体类
	 * @author Pumbaa
	 * 2015-5-15 16:50:30
	 */
	private static final long	serialVersionUID	= 1L;
	
	private String contract_code;
	private String contract_type;
	private String contract_content;
	private String sign_emp;
	private Date sign_date;
	private String contract_custom;
	private String contract_pay;
	private BigDecimal contract_amt;
	private Date create_date;
	private String contact_code1;
	private String contact_code2;
	private String memo;
	
	public CContract()
	{
		super();
	}

	public String getContract_code()
	{
		return contract_code;
	}

	public void setContract_code(String contractCode)
	{
		contract_code = contractCode;
	}

	public String getContract_type()
	{
		return contract_type;
	}

	public void setContract_type(String contractType)
	{
		contract_type = contractType;
	}

	public String getContract_content()
	{
		return contract_content;
	}

	public void setContract_content(String contractContent)
	{
		contract_content = contractContent;
	}

	public String getSign_emp()
	{
		return sign_emp;
	}

	public void setSign_emp(String signEmp)
	{
		sign_emp = signEmp;
	}

	public Date getSign_date()
	{
		return sign_date;
	}

	public void setSign_date(Date signDate)
	{
		sign_date = signDate;
	}

	public String getContract_custom()
	{
		return contract_custom;
	}

	public void setContract_custom(String contractCustom)
	{
		contract_custom = contractCustom;
	}

	public String getContract_pay()
	{
		return contract_pay;
	}

	public void setContract_pay(String contractPay)
	{
		contract_pay = contractPay;
	}

	public BigDecimal getContract_amt()
	{
		return contract_amt;
	}

	public void setContract_amt(BigDecimal contractAmt)
	{
		contract_amt = contractAmt;
	}

	public Date getCreate_date()
	{
		return create_date;
	}

	public void setCreate_date(Date createDate)
	{
		create_date = createDate;
	}

	public String getContact_code1()
	{
		return contact_code1;
	}

	public void setContact_code1(String contactCode1)
	{
		contact_code1 = contactCode1;
	}

	public String getContact_code2()
	{
		return contact_code2;
	}

	public void setContact_code2(String contactCode2)
	{
		contact_code2 = contactCode2;
	}

	public String getMemo()
	{
		return memo;
	}

	public void setMemo(String memo)
	{
		this.memo = memo;
	}
}
