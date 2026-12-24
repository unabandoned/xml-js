var convert = require('../lib');

/*global describe,it,expect*/

describe('Testing xml2js.js: XML fragments', function () {

  it('should convert cdata outside of a root element', function () {
    expect(convert.xml2js('<![CDATA[x]]><a/><![CDATA[y]]>', {compact: false})).toEqual({
      elements: [
        {type: 'cdata', cdata: 'x'},
        {type: 'element', name: 'a'},
        {type: 'cdata', cdata: 'y'}
      ]
    });
  });

  // A tolerated error must not hide a real one, whichever comes first.
  ['<a></b><![CDATA[x]]>', '<![CDATA[x]]><a></b>', 'text<![CDATA[x]]>'].forEach(function (xml) {
    it('should still reject ' + xml, function () {
      var error = null;
      try {
        convert.xml2js(xml);
      } catch (e) {
        error = e;
      }
      expect(error instanceof Error).toEqual(true);
    });
  });

});
