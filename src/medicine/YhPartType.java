package medicine;
/**
 * @author aaron
 * @date : 2015-12-1 上午10:03:46
 */
public class YhPartType  implements java.io.Serializable {

   
	private static final long serialVersionUID = 1L;
	
	private String part_type;
    private String part_subtype;
    private String py_code;
    private String part_desc;

	public String getPart_type() {
		return part_type;
	}
	public void setPart_type(String partType) {
		part_type = partType;
	}
	public String getPart_subtype() {
		return part_subtype;
	}
	public void setPart_subtype(String partSubtype) {
		part_subtype = partSubtype;
	}
	public String getPy_code() {
		return py_code;
	}
	public void setPy_code(String pyCode) {
		py_code = pyCode;
	}
	public String getPart_desc() {
		return part_desc;
	}
	public void setPart_desc(String partDesc) {
		part_desc = partDesc;
	}

}