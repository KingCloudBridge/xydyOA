package cassette;

public class YhCassetteShipDetail implements java.io.Serializable
{
    private static final long	serialVersionUID	= 1L;
    
    private String ship_id;
    private Integer item_id;
    private String drug_code;
    private String cas_id; 
    private String cas_code; 
    private String cas_spec;
    private String cas_rpm;
    private Integer cas_qty;
    private String cas_remark;
    private Integer order_item_id;
    private String ship_status;
    
	public YhCassetteShipDetail()
	{
	}
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((ship_id == null) ? 0 : ship_id.hashCode());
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
		YhCassetteShipDetail other = (YhCassetteShipDetail) obj;
		if (ship_id == null)
		{
			if (other.ship_id != null)
				return false;
		} else if (!ship_id.equals(other.ship_id))
			return false;
		if (item_id == null)
		{
			if (other.item_id != null)
				return false;
		} else if (!item_id.equals(other.item_id))
			return false;
		return true;
	}

	public String getShip_id()
	{
		return ship_id;
	}

	public void setShip_id(String shipId)
	{
		ship_id = shipId;
	}

	public Integer getItem_id()
	{
		return item_id;
	}

	public void setItem_id(Integer itemId)
	{
		item_id = itemId;
	}

	public String getDrug_code()
	{
		return drug_code;
	}

	public void setDrug_code(String drugCode)
	{
		drug_code = drugCode;
	}

	public String getCas_id()
	{
		return cas_id;
	}

	public void setCas_id(String casId)
	{
		cas_id = casId;
	}

	public String getCas_code()
	{
		return cas_code;
	}

	public void setCas_code(String casCode)
	{
		cas_code = casCode;
	}

	public String getCas_spec()
	{
		return cas_spec;
	}

	public void setCas_spec(String casSpec)
	{
		cas_spec = casSpec;
	}

	public String getCas_rpm()
	{
		return cas_rpm;
	}

	public void setCas_rpm(String casRpm)
	{
		cas_rpm = casRpm;
	}

	public Integer getCas_qty()
	{
		return cas_qty;
	}

	public void setCas_qty(Integer casQty)
	{
		cas_qty = casQty;
	}

	public String getCas_remark()
	{
		return cas_remark;
	}

	public void setCas_remark(String casRemark)
	{
		cas_remark = casRemark;
	}

	public Integer getOrder_item_id()
	{
		return order_item_id;
	}

	public void setOrder_item_id(Integer orderItemId)
	{
		order_item_id = orderItemId;
	}

	public String getShip_status()
	{
		return ship_status;
	}

	public void setShip_status(String shipStatus)
	{
		ship_status = shipStatus;
	}
}