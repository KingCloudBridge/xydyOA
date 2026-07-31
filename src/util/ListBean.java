package util;

import java.util.List;

public class ListBean {
	
	@SuppressWarnings("unchecked")
	public ListBean(List result) {
		super();
		this.result = result;
	}
	
	
	
	@SuppressWarnings("unchecked")
	public List getResult() {
		return result;
	}

	@SuppressWarnings("unchecked")
	public void setResult(List result) {
		this.result = result;
	}

	@SuppressWarnings("unchecked")
	private List result;
}
