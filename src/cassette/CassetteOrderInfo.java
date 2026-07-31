package cassette;

import java.util.Date;


/**
 * 药盒信息详情
 * @author Tab
 *
 */
public class CassetteOrderInfo implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	private Integer req_id;
	private String order_no;
	private String prj_code;
	private String hosp_code;
	private String machine_type;
	private Integer machine_qty;
	private String order_type;
	private Date order_date;
	private String order_emp;
	private String remark;
	private Date confirm_date;
	private String confirm_emp;
	private String confirm_flag;
	private String order_status;
	private Integer drug_sample;
	private Date drug_sample_date;
	private String whether_oem;
	private Date plan_ship_date;
	private String form_emp;
	private Date form_date;
	private String cas_code;
	private Date real_ship_date;
	private String whether_pay;
	private String store_type;
	public Integer getReq_id()
	{
		return req_id;
	}
	public void setReq_id(Integer reqId)
	{
		req_id = reqId;
	}
	public String getOrder_no()
	{
		return order_no;
	}
	public void setOrder_no(String orderNo)
	{
		order_no = orderNo;
	}
	public String getPrj_code()
	{
		return prj_code;
	}
	public void setPrj_code(String prjCode)
	{
		prj_code = prjCode;
	}
	public String getHosp_code()
	{
		return hosp_code;
	}
	public void setHosp_code(String hospCode)
	{
		hosp_code = hospCode;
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
	public String getOrder_type()
	{
		return order_type;
	}
	public void setOrder_type(String orderType)
	{
		order_type = orderType;
	}
	public Date getOrder_date()
	{
		return order_date;
	}
	public void setOrder_date(Date orderDate)
	{
		order_date = orderDate;
	}
	public String getOrder_emp()
	{
		return order_emp;
	}
	public void setOrder_emp(String orderEmp)
	{
		order_emp = orderEmp;
	}
	public String getRemark()
	{
		return remark;
	}
	public void setRemark(String remark)
	{
		this.remark = remark;
	}
	public Date getConfirm_date()
	{
		return confirm_date;
	}
	public void setConfirm_date(Date confirmDate)
	{
		confirm_date = confirmDate;
	}
	public String getConfirm_emp()
	{
		return confirm_emp;
	}
	public void setConfirm_emp(String confirmEmp)
	{
		confirm_emp = confirmEmp;
	}
	public String getConfirm_flag()
	{
		return confirm_flag;
	}
	public void setConfirm_flag(String confirmFlag)
	{
		confirm_flag = confirmFlag;
	}
	public String getOrder_status()
	{
		return order_status;
	}
	public void setOrder_status(String orderStatus)
	{
		order_status = orderStatus;
	}
	public Integer getDrug_sample()
	{
		return drug_sample;
	}
	public void setDrug_sample(Integer drugSample)
	{
		drug_sample = drugSample;
	}
	public Date getDrug_sample_date()
	{
		return drug_sample_date;
	}
	public void setDrug_sample_date(Date drugSampleDate)
	{
		drug_sample_date = drugSampleDate;
	}
	public String getWhether_oem()
	{
		return whether_oem;
	}
	public void setWhether_oem(String whetherOem)
	{
		whether_oem = whetherOem;
	}
	public Date getPlan_ship_date()
	{
		return plan_ship_date;
	}
	public void setPlan_ship_date(Date planShipDate)
	{
		plan_ship_date = planShipDate;
	}
	public String getForm_emp()
	{
		return form_emp;
	}
	public void setForm_emp(String formEmp)
	{
		form_emp = formEmp;
	}
	public Date getForm_date()
	{
		return form_date;
	}
	public void setForm_date(Date formDate)
	{
		form_date = formDate;
	}
	public String getCas_code()
	{
		return cas_code;
	}
	public void setCas_code(String casCode)
	{
		cas_code = casCode;
	}
	public Date getReal_ship_date()
	{
		return real_ship_date;
	}
	public void setReal_ship_date(Date realShipDate)
	{
		real_ship_date = realShipDate;
	}
	public String getWhether_pay() {
		return whether_pay;
	}
	public void setWhether_pay(String whetherPay) {
		whether_pay = whetherPay;
	}
	public String getStore_type() {
		return store_type;
	}
	public void setStore_type(String storeType) {
		store_type = storeType;
	}
	
}
