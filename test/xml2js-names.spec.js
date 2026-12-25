/*jslint node:true */
/*global describe,it,expect */

var convert = require('../lib');

describe('Testing xml2js.js with names that exist on Object.prototype:', function () {

  it('keeps an element called __proto__ as a normal key', function () {
    var result = convert.xml2js('<a><__proto__ x="1"/><b/></a>', {compact: true});
    expect(Object.getPrototypeOf(result.a)).toBe(Object.prototype);
    expect(Object.keys(result.a)).toEqual(['__proto__', 'b']);
    expect(convert.js2xml(result, {compact: true})).toEqual('<a><__proto__ x="1"/><b/></a>');
  });

  it('collects repeated __proto__ elements in an array', function () {
    var result = convert.xml2js('<a><__proto__>1</__proto__><__proto__>2</__proto__></a>', {compact: true});
    var own = Object.getOwnPropertyDescriptor(result.a, '__proto__').value;
    expect(own).toEqual([{_text: '1'}, {_text: '2'}]);
  });

  it('does not pick up inherited members for elements like toString', function () {
    expect(convert.xml2js('<a><toString/></a>', {compact: true}).a.toString).toEqual({});
    expect(convert.xml2js('<a><toString/></a>', {compact: true, alwaysArray: true}).a[0].toString).toEqual([{}]);
  });

  it('keeps attributes called __proto__ and hasOwnProperty', function () {
    var result = convert.xml2js('<a __proto__="1" hasOwnProperty=" 2 "/>', {compact: true, trim: true});
    expect(Object.keys(result.a._attributes)).toEqual(['__proto__', 'hasOwnProperty']);
    expect(result.a._attributes.hasOwnProperty).toEqual('2');
  });

  it('reads long runs of name characters in an instruction quickly', function () {
    var start = Date.now();
    convert.xml2js('<?go ' + '-'.repeat(100000) + '?><a/>', {compact: true, instructionHasAttributes: true});
    expect(Date.now() - start < 2000).toBe(true);
  });

});
