package medicine;

import java.util.Date;

public class YhHospAtfCasInfo implements java.io.Serializable {
	
	private static final long serialVersionUID = 1L;
	private String 	hosp_code;
	private String 	cas_code;
	private String 	machine_type;
	private Integer machine_qty;
	private String	machine_desc; 
	
	private Integer machine_cas_qty;
	private Integer send_cas_qty;
	private Integer return_cas_qty;
	private Integer real_cas_qty;
	private Integer pay_cas_qty;
	private Integer his_real_cas_qty;
	private Integer his_pay_cas_qty;
	
	private String 	prop_type;
	private String 	agency_code;
	private Date	first_ship_date;
	private Date	last_ship_date;
	public String getHosp_code() {
		return hosp_code;
	}
	public void setHosp_code(String hospCode) {
		hosp_code = hospCode;
	}
	public String getCas_code() {
		return cas_code;
	}
	public void setCas_code(String casCode) {
		cas_code = casCode;
	}
	public String getMachine_type() {
		return machine_type;
	}
	public void setMachine_type(String machineType) {
		machine_type = machineType;
	}
	public Integer getMachine_qty() {
		return machine_qty;
	}
	public void setMachine_qty(Integer machineQty) {
		machine_qty = machineQty;
	}
	public String getMachine_desc() {
		return machine_desc;
	}
	public void setMachine_desc(String machineDesc) {
		machine_desc = machineDesc;
	}
	public Integer getMachine_cas_qty() {
		return machine_cas_qty;
	}
	public void setMachine_cas_qty(Integer machineCasQty) {
		machine_cas_qty = machineCasQty;
	}
	public Integer getSend_cas_qty() {
		return send_cas_qty;
	}
	public void setSend_cas_qty(Integer sendCasQty) {
		send_cas_qty = sendCasQty;
	}
	public Integer getReturn_cas_qty() {
		return return_cas_qty;
	}
	public void setReturn_cas_qty(Integer returnCasQty) {
		return_cas_qty = returnCasQty;
	}
	public Integer getReal_cas_qty() {
		return real_cas_qty;
	}
	public void setReal_cas_qty(Integer realCasQty) {
		real_cas_qty = realCasQty;
	}

	public String getProp_type() {
		return prop_type;
	}
	public void setProp_type(String propType) {
		prop_type = propType;
	}
	public String getAgency_code() {
		return agency_code;
	}
	public void setAgency_code(String agencyCode) {
		agency_code = agencyCode;
	}
	public Date getFirst_ship_date() {
		return first_ship_date;
	}
	public void setFirst_ship_date(Date firstShipDate) {
		first_ship_date = firstShipDate;
	}
	public Date getLast_ship_date() {
		return last_ship_date;
	}
	public void setLast_ship_date(Date lastShipDate) {
		last_ship_date = lastShipDate;
	}
	public Integer getPay_cas_qty() {
		return pay_cas_qty;
	}
	public void setPay_cas_qty(Integer payCasQty) {
		pay_cas_qty = payCasQty;
	}
	public Integer getHis_real_cas_qty() {
		return his_real_cas_qty;
	}
	public void setHis_real_cas_qty(Integer hisRealCasQty) {
		his_real_cas_qty = hisRealCasQty;
	}
	public Integer getHis_pay_cas_qty() {
		return his_pay_cas_qty;
	}
	public void setHis_pay_cas_qty(Integer hisPayCasQty) {
		his_pay_cas_qty = hisPayCasQty;
	}
	
	
}