package cassette;

public class YhCassetteVoucherDetail implements java.io.Serializable
{

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	
	private	Integer	voucher_id;
	private	Integer	item_id;
	private	String	cas_id;
	private	int	cas_qty;
	private	String	drug_goodsname;
	private	String	drug_name;
	private	String	drug_spec;
	private  String manufacture;
	private  String cup;
	private  String vane;
	private  int slidingholder;
	private  int tip;
	private  String partition_plate;
	private  String ppheight; 
	private  String rpm;
	private  String asm_remark;
	private  String cas_code;
	private  String cas_spec;
	private  String remark;
	public Integer getVoucher_id() {
		return voucher_id;
	}
	public void setVoucher_id(Integer voucherId) {
		voucher_id = voucherId;
	}
	public Integer getItem_id() {
		return item_id;
	}
	public void setItem_id(Integer itemId) {
		item_id = itemId;
	}
	public String getCas_id() {
		return cas_id;
	}
	public void setCas_id(String casId) {
		cas_id = casId;
	}
	public int getCas_qty() {
		return cas_qty;
	}
	public void setCas_qty(int casQty) {
		cas_qty = casQty;
	}
	public String getDrug_goodsname() {
		return drug_goodsname;
	}
	public void setDrug_goodsname(String drugGoodsname) {
		drug_goodsname = drugGoodsname;
	}
	public String getDrug_name() {
		return drug_name;
	}
	public void setDrug_name(String drugName) {
		drug_name = drugName;
	}
	public String getDrug_spec() {
		return drug_spec;
	}
	public void setDrug_spec(String drugSpec) {
		drug_spec = drugSpec;
	}
	public String getManufacture() {
		return manufacture;
	}
	public void setManufacture(String manufacture) {
		this.manufacture = manufacture;
	}
	public String getCup() {
		return cup;
	}
	public void setCup(String cup) {
		this.cup = cup;
	}
	public String getVane() {
		return vane;
	}
	public void setVane(String vane) {
		this.vane = vane;
	}
	public int getSlidingholder() {
		return slidingholder;
	}
	public void setSlidingholder(int slidingholder) {
		this.slidingholder = slidingholder;
	}
	public int getTip() {
		return tip;
	}
	public void setTip(int tip) {
		this.tip = tip;
	}
	public String getAsm_remark() {
		return asm_remark;
	}
	public void setAsm_remark(String asmRemark) {
		asm_remark = asmRemark;
	}
	public String getPartition_plate() {
		return partition_plate;
	}
	public void setPartition_plate(String partitionPlate) {
		partition_plate = partitionPlate;
	}
	public String getRpm() {
		return rpm;
	}
	public void setRpm(String rpm) {
		this.rpm = rpm;
	}
	public String getCas_code() {
		return cas_code;
	}
	public void setCas_code(String casCode) {
		cas_code = casCode;
	}
	public String getCas_spec() {
		return cas_spec;
	}
	public void setCas_spec(String casSpec) {
		cas_spec = casSpec;
	}
	public String getRemark() {
		return remark;
	}
	public void setRemark(String remark) {
		this.remark = remark;
	}
	public String getPpheight() {
		return ppheight;
	}
	public void setPpheight(String ppheight) {
		this.ppheight = ppheight;
	}
	
	
	
}