using System.Text.RegularExpressions;

const string logs =
    """
    [14:05:18.207][I][remote.pronto:231]: Received Pronto: data=
    [14:05:18.207][I][remote.pronto:239]: 0000 006D 000D 0000 005C 0018 002D 0018 002D 0018 0016 0018 0016 0018 002D 0018 0016 0018 0016 0018 002D 0018 0016 0018 0016 0018 0016 0018 0016 0180 
    [14:05:18.207][I][remote.pronto:231]: Received Pronto: data=
    [14:05:18.221][I][remote.pronto:239]: 0000 006D 000D 0000 005C 0018 002D 0018 002D 0018 0016 0018 0016 0018 002D 0018 0016 0018 0016 0018 002D 0018 0016 0018 0016 0018 0016 0018 0016 0180 
    ..... truncated for brevity .....
    [14:05:21.624][I][remote.pronto:239]: 0000 006D 000D 0000 005D 0016 002F 0016 002F 0016 0018 0016 0018 0016 002F 0016 0018 0016 0018 0016 002F 0016 0018 0016 0018 0016 0018 0016 0018 0180 
    [14:05:21.624][I][remote.pronto:231]: Received Pronto: data=
    [14:05:21.625][I][remote.pronto:239]: 0000 006D 000D 0000 005D 0016 002F 0016 002F 0016 0018 0016 0018 0016 002F 0016 0018 0016 0018 0016 002F 0016 0018 0016 0018 0016 0018 0016 0018 0180 
    """;

var prontoRgx = new Regex(@"^.*:\s(([0-9]|[A-F]|\s)+$)", RegexOptions.Compiled);

var codes = logs
    .Split(Environment.NewLine)
    .Select(line => prontoRgx.Match(line))
    .Where(static match => match.Success)
    .Select(static match => match.Groups[1].Value)
    .Select(static match => match.Replace(" ", string.Empty))
    .Select(static hexCode => Convert.FromHexString(hexCode))
    .ToList();

var length = codes
    .Max(static c => c.Length); // ignoring truncated results
var usableCodes = codes
    .Where(c => c.Length == length)
    .ToList();

var bestCode = new byte[length];

for (var idx = 0; idx < length; idx++)
{
    bestCode[idx] = usableCodes
        .Select(code => code[idx])
        .GroupBy(static val => val)
        .OrderByDescending(static grp => grp.Count())
        .Select(static grp => grp.Key)
        .First();
}

var formatted = Regex.Replace(Convert.ToHexString(bestCode), ".{4}", "$0 ").TrimEnd();
Console.WriteLine($"Best code found: {formatted}");