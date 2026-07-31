/***
 * 表attendance_record实体类
 */
package financial;

import java.math.BigDecimal;
import java.util.Date;

public class FYRemitClaim implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer				claim_id;
	private Integer				remit_id;
	private String				payer;
	private BigDecimal			claim_amount;
	private String				agency;
	private String				claim_code;
	private String				claim_emp;
	private Date				claim_time;
	private String				claim_status;
	private String				remark;
	private String				ids;
	public Integer getClaim_id()
	{
		return claim_id;
	}
	public void setClaim_id(Integer claimId)
	{
		claim_id = claimId;
	}
	public Integer getRemit_id()
	{
		return remit_id;
	}
	public void setRemit_id(Integer remitId)
	{
		remit_id = remitId;
	}
	public String getPayer()
	{
		return payer;
	}
	public void setPayer(String payer)
	{
		this.payer = payer;
	}

	public BigDecimal getClaim_amount()
	{
		return claim_amount;
	}
	public void setClaim_amount(BigDecimal claimAmount)
	{
		claim_amount = claimAmount;
	}
	public String getAgency()
	{
		return agency;
	}
	public void setAgency(String agency)
	{
		this.agency = agency;
	}
	public String getClaim_code()
	{
		return claim_code;
	}
	public void setClaim_code(String claimCode)
	{
		claim_code = claimCode;
	}
	public String getClaim_emp()
	{
		return claim_emp;
	}
	public void setClaim_emp(String claimEmp)
	{
		claim_emp = claimEmp;
	}
	public Date getClaim_time()
	{
		return claim_time;
	}
	public void setClaim_time(Date claimTime)
	{
		claim_time = claimTime;
	}
	public String getClaim_status()
	{
		return claim_status;
	}
	public void setClaim_status(String claimStatus)
	{
		claim_status = claimStatus;
	}
	public String getRemark()
	{
		return remark;
	}
	public void setRemark(String remark)
	{
		this.remark = remark;
	}
	public String getIds()
	{
		return ids;
	}
	public void setIds(String ids)
	{
		this.ids = ids;
	}
	

	
}
