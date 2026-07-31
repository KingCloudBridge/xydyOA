package medicine;

/**
 * YhManufacture entity. @author MyEclipse Persistence Tools
 */

public class YhManufacture implements java.io.Serializable {

	private static final long serialVersionUID = 1L;
	private String code;
	private String name;
	private String py_code;


	public String getCode() {
		return this.code;
	}

	public void setCode(String code) {
		this.code = code;
	}

	public String getName() {
		return this.name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getPy_code() {
		return py_code;
	}

	public void setPy_code(String pyCode) {
		py_code = pyCode;
	}


}