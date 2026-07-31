/***
 * 表attendance_record实体类
 */
package financial;

import java.math.BigDecimal;
import java.util.Date;

public class FYRemitAcct implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private int					remit_id;
	private String				remit_acct;
	private Date				pay_time;
	private String				remit_company;
	private String				my_acct;
	private BigDecimal			in_amount;
	private BigDecimal			out_amount;
	private BigDecimal			balance;
	private String				status;
	private Integer			    sorder_id;
	private String				remark;
	
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((in_amount == null) ? 0 : in_amount.hashCode());
		result = prime * result + ((pay_time == null) ? 0 : pay_time.hashCode());
		result = prime * result + ((remark == null) ? 0 : remark.hashCode());
		result = prime * result + ((remit_acct == null) ? 0 : remit_acct.hashCode());
		result = prime * result + ((remit_company == null) ? 0 : remit_company.hashCode());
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
		FYRemitAcct other = (FYRemitAcct) obj;
		if (in_amount == null)
		{
			if (other.in_amount != null)
				return false;
		} else if (!in_amount.equals(other.in_amount))
			return false;
		if (pay_time == null)
		{
			if (other.pay_time != null)
				return false;
		} else if (!pay_time.equals(other.pay_time))
			return false;
		if (remark == null)
		{
			if (other.remark != null)
				return false;
		} else if (!remark.equals(other.remark))
			return false;
		if (remit_acct == null)
		{
			if (other.remit_acct != null)
				return false;
		} else if (!remit_acct.equals(other.remit_acct))
			return false;
		if (remit_company == null)
		{
			if (other.remit_company != null)
				return false;
		} else if (!remit_company.equals(other.remit_company))
			return false;
		return true;
	}
	public int getRemit_id()
	{
		return remit_id;
	}
	public void setRemit_id(int remitId)
	{
		remit_id = remitId;
	}
	public String getRemit_acct()
	{
		return remit_acct;
	}
	public void setRemit_acct(String remitAcct)
	{
		remit_acct = remitAcct;
	}
	public Date getPay_time()
	{
		return pay_time;
	}
	public void setPay_time(Date payTime)
	{
		pay_time = payTime;
	}
	public String getRemit_company()
	{
		return remit_company;
	}
	public void setRemit_company(String remitCompany)
	{
		remit_company = remitCompany;
	}
	public String getMy_acct()
	{
		return my_acct;
	}
	public void setMy_acct(String myAcct)
	{
		my_acct = myAcct;
	}
	public BigDecimal getIn_amount()
	{
		return in_amount;
	}
	public void setIn_amount(BigDecimal inAmount)
	{
		in_amount = inAmount;
	}
	public BigDecimal getOut_amount()
	{
		return out_amount;
	}
	public void setOut_amount(BigDecimal outAmount)
	{
		out_amount = outAmount;
	}
	public BigDecimal getBalance()
	{
		return balance;
	}
	public void setBalance(BigDecimal balance)
	{
		this.balance = balance;
	}
	public String getStatus()
	{
		return status;
	}
	public void setStatus(String status)
	{
		this.status = status;
	}
	public Integer getSorder_id()
	{
		return sorder_id;
	}
	public void setSorder_id(Integer sorderId)
	{
		sorder_id = sorderId;
	}
	public String getRemark()
	{
		return remark;
	}
	public void setRemark(String remark)
	{
		this.remark = remark;
	}
}
