package medicine;
/**
 * @author aaron
 * @date : 2015-12-1 上午10:04:02
 */
public class YhPartinfo implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private String part_code;
	private String part_name;
	private String part_type;
	private String part_spec;
	private String remark;
	public String getPart_code() {
		return part_code;
	}
	public void setPart_code(String partCode) {
		part_code = partCode;
	}
	public String getPart_name() {
		return part_name;
	}
	public void setPart_name(String partName) {
		part_name = partName;
	}
	public String getPart_type() {
		return part_type;
	}
	public void setPart_type(String partType) {
		part_type = partType;
	}
	public String getRemark() {
		return remark;
	}
	public void setRemark(String remark) {
		this.remark = remark;
	}
	public String getPart_spec() {
		return part_spec;
	}
	public void setPart_spec(String partSpec) {
		part_spec = partSpec;
	}
	
	
}