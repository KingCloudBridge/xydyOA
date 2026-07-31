package cassette;

import java.util.Date;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;
@JsonIgnoreProperties(ignoreUnknown = true)
public class YhCassetteShipInfo implements java.io.Serializable
{
    private static final long	serialVersionUID	= 1L;
    
    private String ship_id;
    private String ship_no;
    private String hosp_code;
    private Date ship_date;
    private String ship_emp;
    private String order_no;
    private Date order_date;
    private String confirm_flag;
    private String confirm_emp;
    private Date confirm_date;
    private String track_no;
    private String remark;
    private String machine_type;
    private Integer machine_qty;
    
	public YhCassetteShipInfo()
	{
	}

	public String getShip_id()
	{
		return ship_id;
	}

	public void setShip_id(String shipId)
	{
		ship_id = shipId;
	}

	public String getShip_no()
	{
		return ship_no;
	}

	public void setShip_no(String shipNo)
	{
		ship_no = shipNo;
	}

	public String getHosp_code()
	{
		return hosp_code;
	}

	public void setHosp_code(String hospCode)
	{
		hosp_code = hospCode;
	}

	public Date getShip_date()
	{
		return ship_date;
	}

	public void setShip_date(Date shipDate)
	{
		ship_date = shipDate;
	}

	public String getShip_emp()
	{
		return ship_emp;
	}

	public void setShip_emp(String shipEmp)
	{
		ship_emp = shipEmp;
	}

	public String getOrder_no()
	{
		return order_no;
	}

	public void setOrder_no(String orderNo)
	{
		order_no = orderNo;
	}

	public Date getOrder_date()
	{
		return order_date;
	}

	public void setOrder_date(Date orderDate)
	{
		order_date = orderDate;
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

	public String getTrack_no()
	{
		return track_no;
	}

	public void setTrack_no(String trackNo)
	{
		track_no = trackNo;
	}

	public String getRemark()
	{
		return remark;
	}

	public void setRemark(String remark)
	{
		this.remark = remark;
	}

	public String getMachine_type()
	{
		return machine_type;
	}

	public void setMachine_type(String machineType)
	{
		machine_type = machineType;
	}

	public Integer getMachine_qty()
	{
		return machine_qty;
	}

	public void setMachine_qty(Integer machineQty)
	{
		machine_qty = machineQty;
	}
}