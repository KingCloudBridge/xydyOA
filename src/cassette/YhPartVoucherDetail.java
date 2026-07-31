package cassette;

public class YhPartVoucherDetail implements java.io.Serializable
{

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	
	private	Integer	part_voucher_id;
	private	String	part_code;
	private	String	part_spec;
	private	Integer	part_qty;
	private	String	part_desc;
	private Integer item_id;
	public Integer getPart_voucher_id() {
		return part_voucher_id;
	}
	public void setPart_voucher_id(Integer partVoucherId) {
		part_voucher_id = partVoucherId;
	}
	public String getPart_code() {
		return part_code;
	}
	public void setPart_code(String partCode) {
		part_code = partCode;
	}
	public String getPart_spec() {
		return part_spec;
	}
	public void setPart_spec(String partSpec) {
		part_spec = partSpec;
	}
	public Integer getPart_qty() {
		return part_qty;
	}
	public void setPart_qty(Integer partQty) {
		part_qty = partQty;
	}
	public String getPart_desc() {
		return part_desc;
	}
	public void setPart_desc(String partDesc) {
		part_desc = partDesc;
	}
	public Integer getItem_id() {
		return item_id;
	}
	public void setItem_id(Integer itemId) {
		item_id = itemId;
	}
	
	
	
}