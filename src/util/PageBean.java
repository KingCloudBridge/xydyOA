package util;

import java.util.List;

public class PageBean <E>{

	public PageBean(int totalProperty, List<E> result) {
		super();
		this.totalProperty = totalProperty;
		this.result = result;
	}

	public int getTotalProperty() {
		return totalProperty;
	}

	public void setTotalProperty(int totalProperty) {
		this.totalProperty = totalProperty;
	}


	@SuppressWarnings("unchecked")
	public List getResult() {
		return result;
	}


	public void setResult(List<E> result) {
		this.result = result;
	}

	private int totalProperty;

	@SuppressWarnings("unchecked")
	private List result;

}
