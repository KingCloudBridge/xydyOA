package cassette;

public class YhCassetteAssembleDetail implements java.io.Serializable
{
    private static final long	serialVersionUID	= 1L;
    
    private Integer asm_id;
    private Integer item_id;
    private String drug_code;
    private Integer cas_qty;
    private String cup;
    private String vane;
    private Integer slidingholder;
    private Integer tip;
    private String partition_plate;
    private Double ppheight;
    private String rpm;
    private String cas_id;
    private String asm_flag;
    private String asm_remark;
    private String cas_code;
	public YhCassetteAssembleDetail()
	{
	}
	
	@Override
	public int hashCode()
	{
		final int prime = 31;
		int result = 1;
		result = prime * result + ((asm_id == null) ? 0 : asm_id.hashCode());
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
		YhCassetteAssembleDetail other = (YhCassetteAssembleDetail) obj;
		if (asm_id == null)
		{
			if (other.asm_id != null)
				return false;
		} else if (!asm_id.equals(other.asm_id))
			return false;
		if (item_id == null)
		{
			if (other.item_id != null)
				return false;
		} else if (!item_id.equals(other.item_id))
			return false;
		return true;
	}

	public Integer getAsm_id()
	{
		return asm_id;
	}

	public void setAsm_id(Integer asmId)
	{
		asm_id = asmId;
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

	public String getCup()
	{
		return cup;
	}

	public void setCup(String cup)
	{
		this.cup = cup;
	}

	public String getVane()
	{
		return vane;
	}

	public void setVane(String vane)
	{
		this.vane = vane;
	}

	public Integer getSlidingholder()
	{
		return slidingholder;
	}

	public void setSlidingholder(Integer slidingholder)
	{
		this.slidingholder = slidingholder;
	}

	public Integer getTip()
	{
		return tip;
	}

	public void setTip(Integer tip)
	{
		this.tip = tip;
	}

	public String getPartition_plate()
	{
		return partition_plate;
	}

	public void setPartition_plate(String partitionPlate)
	{
		partition_plate = partitionPlate;
	}



	public String getRpm()
	{
		return rpm;
	}

	public void setRpm(String rpm)
	{
		this.rpm = rpm;
	}

	public String getCas_id()
	{
		return cas_id;
	}

	public void setCas_id(String casId)
	{
		cas_id = casId;
	}

	public String getAsm_flag()
	{
		return asm_flag;
	}

	public void setAsm_flag(String asmFlag)
	{
		asm_flag = asmFlag;
	}

	public Integer getCas_qty()
	{
		return cas_qty;
	}

	public void setCas_qty(Integer casQty)
	{
		cas_qty = casQty;
	}

	public String getAsm_remark()
	{
		return asm_remark;
	}

	public void setAsm_remark(String asmRemark)
	{
		asm_remark = asmRemark;
	}

	public String getCas_code()
	{
		return cas_code;
	}

	public void setCas_code(String casCode)
	{
		cas_code = casCode;
	}

	public Double getPpheight()
	{
		return ppheight;
	}

	public void setPpheight(Double ppheight)
	{
		this.ppheight = ppheight;
	}



}