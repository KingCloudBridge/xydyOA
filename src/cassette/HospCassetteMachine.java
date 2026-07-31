package cassette;

public class HospCassetteMachine {
	private String agency_name;
	private String machine_type;
	private Integer machine_qty;
	private String machine_desc;

	public String getAgency_name() {
		return agency_name;
	}
	public void setAgency_name(String agencyName) {
		agency_name = agencyName;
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
	
}
