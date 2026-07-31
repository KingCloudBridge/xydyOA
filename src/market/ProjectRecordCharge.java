package market;

import java.math.BigDecimal;
import java.util.Date;

public class ProjectRecordCharge implements java.io.Serializable
{
    private static final long	serialVersionUID	= 1L;
    
    private Integer record_id;
    private Integer charge_id;
    private String amount_type; 
    private BigDecimal amount; 
    private String amount_desc;
    private Date create_time;
    
	public ProjectRecordCharge()
	{
	}
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((record_id == null) ? 0 : record_id.hashCode());
		result = prime * result + ((charge_id == null) ? 0 : charge_id.hashCode());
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
		ProjectRecordCharge other = (ProjectRecordCharge) obj;
		if (record_id == null)
		{
			if (other.record_id != null)
				return false;
		} else if (!record_id.equals(other.record_id))
			return false;
		if (charge_id == null)
		{
			if (other.charge_id != null)
				return false;
		} else if (!charge_id.equals(other.charge_id))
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

	public Integer getCharge_id()
	{
		return charge_id;
	}

	public void setCharge_id(Integer chargeId)
	{
		charge_id = chargeId;
	}

	public String getAmount_type()
	{
		return amount_type;
	}

	public void setAmount_type(String amountType)
	{
		amount_type = amountType;
	}

	public BigDecimal getAmount()
	{
		return amount;
	}

	public void setAmount(BigDecimal amount)
	{
		this.amount = amount;
	}

	public String getAmount_desc()
	{
		return amount_desc;
	}

	public void setAmount_desc(String amountDesc)
	{
		amount_desc = amountDesc;
	}

	public Date getCreate_time()
	{
		return create_time;
	}

	public void setCreate_time(Date createTime)
	{
		create_time = createTime;
	}
}