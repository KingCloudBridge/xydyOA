package util;

import java.util.Date;

import net.sf.json.JsonConfig;

import net.sf.json.util.CycleDetectionStrategy;

public class JsonUtil {

	/**
	 * 
	 * @param datePattern
	 * @return
	 */
	public static JsonConfig configJson(String datePattern) {

		JsonConfig jf = new JsonConfig();
		jf.setExcludes(new String[] { "" });
		jf.setIgnoreDefaultExcludes(false);
		jf.setCycleDetectionStrategy(CycleDetectionStrategy.LENIENT);
		jf.registerJsonValueProcessor(Date.class, new DateJsonValueProcessor(
				datePattern));

		return jf;
	}

}
